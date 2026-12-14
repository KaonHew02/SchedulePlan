import { useEffect, useRef } from 'react'
import { alertAt, dueLabel, occurrenceDays } from '../lib/reminders'
import { useReminders } from '../lib/store'

/**
 * Pops reminders up as they fall due, whichever screen is showing.
 *
 * This used to live inside the Reminders screen, which is only drawn while it
 * is the screen you are on — so a reminder only ever popped up if you
 * happened to be looking at the list of reminders at that minute. It is drawn
 * once, beside every screen, and draws nothing itself.
 *
 * It is still only a timer in an open page. There is no server, so nothing
 * pops up while SchedulePlan is closed, and on a phone that also means while
 * it is in the background.
 */
export default function ReminderAlerts({ onToast }: { onToast: (message: string) => void }) {
  const reminders = useReminders()
  // Only alert for things that fall due while the app is open. Firing for
  // everything already overdue at startup would be a wall of popups, and the
  // Overdue list says it better anyway.
  const openedAt = useRef(Date.now())
  const alerted = useRef(new Set<string>())

  useEffect(() => {
    const tick = () => {
      const now = Date.now()
      for (const reminder of reminders) {
        if (reminder.done) continue
        // A repeat has a moment per day, and each is its own alert — so the
        // key has to carry the day, not just the reminder.
        for (const day of occurrenceDays(reminder)) {
          const moment = alertAt(reminder, day)
          // An all-day reminder with no alert time sits under Today and is quiet.
          if (moment === null) break
          const key = `${reminder.id}@${day}`
          if (alerted.current.has(key)) continue
          if (moment > openedAt.current && moment <= now) {
            alerted.current.add(key)
            onToast(reminder.title)
            void notify(reminder.title, dueLabel(reminder))
          }
        }
      }
    }
    const timer = setInterval(tick, 20_000)
    tick()
    return () => clearInterval(timer)
  }, [reminders, onToast])

  return null
}

/**
 * The system notification, on top of the toast, if alerts are turned on.
 *
 * Through the offline worker where there is one. Chrome on Android refuses
 * `new Notification()` outright and only shows one a worker asks for, and an
 * iPhone home-screen app is built the same way; a laptop browser takes either.
 */
async function notify(title: string, body: string): Promise<void> {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  try {
    const worker = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : undefined
    if (worker) await worker.showNotification(title, { body })
    else new Notification(title, { body })
  } catch {
    // The toast has already said it.
  }
}
