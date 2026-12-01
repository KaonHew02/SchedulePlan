import { useMemo, useRef, useState } from 'react'
import { ChevronDown, Spinner } from './Icons'
import Popover from './Popover'
import { locale, tr, useLang } from '../lib/i18n'
import { cityKey } from '../lib/places'
import {
  findRegion,
  regionsOfCity,
  spotName,
  useCountryPlaces,
  type City,
  type CountryPlaces,
  type Region,
} from '../lib/regions'

/**
 * Picking a 地区 or a 城市, the way a country is picked: tap, search, choose.
 * China, then 广东, then 广州 or 深圳.
 *
 * Unlike a country it is never only a choice from the list. The list is what
 * Seasons knows (src/lib/regions.ts), which stops at towns of 15,000 people
 * and at countries with a card, and 西塘 or a village in Bali is as good a
 * place to have been as 广州 — so whatever is typed can be kept as it is.
 * What was typed before for this country comes first, as the old suggestions
 * did.
 */

/** More than this and the list asks for another letter instead. */
const SHOWN = 80

interface Option {
  name: string
  /** Said beside it, quieter: the region of a city, the 市 of a county. */
  sub?: string
  /** Lower-cased names to search. */
  hay: string
  /** Only found by searching. */
  minor?: boolean
}

function rank(option: Option, query: string): number {
  const names = option.hay.split('|')
  if (names.includes(query)) return 0
  if (names.some((name) => name.startsWith(query))) return 1
  return 2
}

function Picker({
  value,
  onPick,
  label,
  placeholder,
  typed,
  options,
  loading,
  open,
  setOpen,
  empty,
}: {
  value: string
  onPick: (value: string, option: Option | null) => void
  label: string
  placeholder: string
  typed: string[]
  options: Option[]
  loading: boolean
  open: boolean
  setOpen: (open: boolean) => void
  /** What the list says when there is nothing in it to choose. */
  empty: string
}) {
  const anchor = useRef<HTMLButtonElement>(null)
  const [query, setQuery] = useState('')
  const q = cityKey(query)

  const { recent, matches, more } = useMemo(() => {
    // What was typed before, unless the list has it under the same name.
    const known = new Set(options.map((option) => cityKey(option.name)))
    const recent = typed
      .filter((name) => !known.has(cityKey(name)))
      .map((name): Option => ({ name, hay: cityKey(name) }))
      .filter((option) => !q || option.hay.includes(q))
    const first = new Set(typed.map(cityKey))
    let matches: Option[]
    if (!q) {
      matches = options.filter((option) => !option.minor)
      // Typed before goes first, then the rest in the list's own order.
      matches = [
        ...matches.filter((option) => first.has(cityKey(option.name))),
        ...matches.filter((option) => !first.has(cityKey(option.name))),
      ]
    } else {
      matches = options
        .map((option, at) => ({ option, at, rank: rank(option, q) }))
        .filter(({ option }) => option.hay.includes(q))
        .sort((a, b) => a.rank - b.rank || Number(a.option.minor ?? 0) - Number(b.option.minor ?? 0) || a.at - b.at)
        .map(({ option }) => option)
    }
    return { recent, matches: matches.slice(0, SHOWN), more: matches.length > SHOWN }
  }, [options, typed, q])

  const exact = [...recent, ...matches].some((option) => option.hay.split('|').includes(q))
  const pick = (name: string, option: Option | null) => {
    onPick(name, option)
    setOpen(false)
  }

  const row = 'flex w-full items-baseline gap-2 rounded-lg px-3 py-2 text-left transition-colors'
  const chosen = (name: string) => cityKey(name) === cityKey(value)

  return (
    <>
      <button
        ref={anchor}
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => {
          setQuery('')
          setOpen(!open)
        }}
        className={`flex min-w-0 items-center gap-1.5 rounded-xl bg-neutral-100 px-3 py-1.5 text-[15px] transition-colors hover:bg-neutral-200/70 ${
          open ? 'bg-neutral-200/70 ring-2 ring-brand-500/40' : ''
        }`}
      >
        <span className={`truncate ${value ? '' : 'text-neutral-400'}`}>{value || placeholder}</span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
      </button>

      {open && (
        <Popover anchor={anchor} label={label} onClose={() => setOpen(false)}>
          {/* Not a <form>: the panel is portalled, but React still bubbles its
              submit up to the schedule form, which would save the whole item. */}
          <div className="w-[256px] p-2">
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter') return
                // Return keeps what was typed, or the one place it can only mean.
                event.preventDefault()
                event.stopPropagation()
                const text = query.trim()
                if (!text) return
                const only = matches.length === 1 && recent.length === 0 ? matches[0] : null
                const same = [...recent, ...matches].find((option) => option.hay.split('|').includes(q))
                const option = same ?? only
                pick(option ? option.name : text, option && !recent.includes(option) ? option : null)
              }}
              placeholder={tr('Search or type', '搜索或输入')}
              aria-label={label}
              enterKeyHint="done"
              className="mb-1 w-full rounded-lg bg-neutral-100 px-3 py-2 text-[14px] outline-hidden placeholder:text-neutral-400"
            />
            <div className="no-scrollbar max-h-[260px] overflow-y-auto">
              {query.trim() && !exact && (
                <button type="button" onClick={() => pick(query.trim(), null)} className={`${row} hover:bg-neutral-100`}>
                  <span className="truncate text-[14px] text-brand-700">
                    {tr(`Use “${query.trim()}”`, `用“${query.trim()}”`)}
                  </span>
                </button>
              )}
              {value && !query && (
                <button
                  type="button"
                  onClick={() => pick('', null)}
                  className={`${row} text-[14px] text-neutral-500 hover:bg-neutral-100`}
                >
                  {tr('Clear', '清除')}
                </button>
              )}
              {[...recent, ...matches].map((option, i) => (
                <button
                  key={`${option.name}|${option.sub ?? ''}|${i}`}
                  type="button"
                  onClick={() => pick(option.name, recent.includes(option) ? null : option)}
                  className={`${row} ${chosen(option.name) ? 'bg-brand-50' : 'hover:bg-neutral-100'}`}
                >
                  <span className={`truncate text-[14px] ${chosen(option.name) ? 'font-medium text-brand-700' : ''}`}>
                    {option.name}
                  </span>
                  {option.sub && <span className="shrink-0 truncate text-[12px] text-neutral-400">{option.sub}</span>}
                </button>
              ))}
              {loading && (
                <p className="flex items-center justify-center gap-2 px-3 py-3 text-[13px] text-neutral-400">
                  <Spinner className="h-3.5 w-3.5" />
                  {tr('Loading places…', '正在载入地点…')}
                </p>
              )}
              {more && (
                <p className="px-3 py-2 text-center text-[12px] text-neutral-400">
                  {tr('Type to find more', '输入名字找更多')}
                </p>
              )}
              {!loading && !query && recent.length === 0 && matches.length === 0 && (
                <p className="px-3 py-4 text-center text-[13px] text-neutral-400">{empty}</p>
              )}
            </div>
          </div>
        </Popover>
      )}
    </>
  )
}

/** Where a Seasons card names a place, it comes first, in the cards' order. */
const byRank = (a: { rank: number | null }, b: { rank: number | null }) =>
  (a.rank ?? Infinity) - (b.rank ?? Infinity)

/**
 * Regions in the app's language: the ones Seasons has cards for first —
 * 曼谷, 普吉, 清迈 before 安纳乍伦 — then China's in its own order and
 * everyone else's by name.
 */
function regionOptions(data: CountryPlaces | null, country: string): (Option & { region: Region })[] {
  const list = (data?.regions ?? []).map((region) => ({ name: spotName(region), hay: region.hay, region }))
  if (country !== 'CN') list.sort((a, b) => a.name.localeCompare(b.name, locale()))
  return list.sort((a, b) => byRank(a.region, b.region))
}

/** Cities the cards name first (广州, 深圳), then the rest in the list's order. */
function cityOptions(data: CountryPlaces | null, region: Region | null): (Option & { city: City })[] {
  const cities = [...(region ? region.cities : (data?.cities ?? []))].sort(byRank)
  return cities.map((city) => ({
    name: spotName(city),
    // Beside a county its 市; beside any city, when no region is chosen, its region.
    sub: city.under ? spotName(city.under) : !region && city.region ? spotName(city.region) : undefined,
    hay: city.hay,
    minor: city.minor,
    city,
  }))
}

/** The 地区 row: 广东, 沙巴. */
export function RegionSelect({
  country,
  value,
  onChange,
  typed,
  city,
  onCityStale,
}: {
  country: string
  value: string
  onChange: (value: string) => void
  /** Regions typed for this country before. */
  typed: string[]
  /** The city beside it, if the form has one. */
  city?: string
  /** Called when the region picked is not the one the city is in. */
  onCityStale?: () => void
}) {
  const [open, setOpen] = useState(false)
  const [wanted, setWanted] = useState(false)
  const { data, loading } = useCountryPlaces(country, wanted)
  const lang = useLang()
  const options = useMemo(() => regionOptions(data, country), [data, country, lang])
  return (
    <Picker
      value={value}
      label={tr('Region', '地区')}
      placeholder={tr('Optional', '选填')}
      typed={typed}
      options={options}
      loading={loading}
      open={open}
      setOpen={(next) => {
        if (next) setWanted(true)
        setOpen(next)
      }}
      empty={tr('Type the region', '输入地区名字')}
      onPick={(next, option) => {
        // 广州 is no use once the region is 江苏: a city known to be somewhere
        // else goes. One the list does not know (西塘) is left alone.
        const region = option && 'region' in option ? (option.region as Region) : findRegion(data, next)
        if (city && region && onCityStale) {
          const homes = regionsOfCity(data, city)
          if (homes.length && !homes.includes(region)) onCityStale()
        }
        onChange(next)
      }}
    />
  )
}

/** The 城市 row: the cities of the region chosen, or of the whole country. */
export function CitySelect({
  country,
  region,
  value,
  onChange,
  typed,
  onRegion,
}: {
  country: string
  region: string
  value: string
  onChange: (value: string) => void
  /** Cities typed for this country, and region, before. */
  typed: string[]
  /** Fills in the region when a city is picked without one: 深圳 → 广东. */
  onRegion?: (region: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [wanted, setWanted] = useState(false)
  const { data, loading } = useCountryPlaces(country, wanted)
  const lang = useLang()
  const home = useMemo(() => findRegion(data, region), [data, region])
  const options = useMemo(() => cityOptions(data, home), [data, home, lang])
  return (
    <Picker
      value={value}
      label={tr('City', '城市')}
      placeholder={tr('Optional', '选填')}
      typed={typed}
      options={options}
      loading={loading}
      open={open}
      setOpen={(next) => {
        if (next) setWanted(true)
        setOpen(next)
      }}
      empty={tr('Type the city', '输入城市名字')}
      onPick={(next, option) => {
        const city = option && 'city' in option ? (option.city as City) : null
        if (city?.region && !region.trim() && onRegion) onRegion(spotName(city.region))
        onChange(next)
      }}
    />
  )
}
