import { useEffect, useState } from 'react'
import airportsZh from '../seasons/airports.json'
import airportsEn from '../seasons/airports.en.json'
import { cardsInChinese, placesByCard, type Destination, type Place } from '../seasons/seasons'
import { isZh } from './i18n'
import { cityKey } from './places'

/**
 * The 地区 and 城市 a country has, for the pickers in the schedule and
 * wishlist forms: China, then 广东, then 广州 or 深圳.
 *
 * Nothing new is kept for it. Seasons already ships every 省, 市 and 区县 in
 * China, and every state or province elsewhere with its towns of 15,000
 * people or more (src/seasons/places.json), filed under the card each is on;
 * and every card says which country it is in. A country's regions are the
 * top places on its cards, and a region's cities are the places under it.
 *
 * What it cannot know is left to typing, which always works: a country with
 * no card of its own, a card that crosses a border (the Baltic states, the
 * Caribbean) whose places cannot be told apart by country, and a town of
 * fewer than 15,000 people.
 */

export interface Spot {
  /** Its names in Chinese, the one to show first: 广东, 广东省. Can be empty. */
  zh: string[]
  /** And in English: Guangdong. */
  en: string[]
  /** Every name, lower-cased, for the search. */
  hay: string
  /**
   * Where a Seasons card names it, how early: 曼谷 and 普吉 come before 安纳乍伦,
   * 广州 and 深圳 before 韶关. Null for the places no card names.
   */
  rank: number | null
}

export interface City extends Spot {
  /** The region it is in, when the country has regions. */
  region: Region | null
  /**
   * Found only by searching, not shown in the list: a 县 or 县级市 under a
   * 市 (阳朔, 义乌), or a district of 北京. The list of 广东 is its 21 cities,
   * not every county in them.
   */
  minor: boolean
  /** The 市 a minor one is in, to say beside it: 义乌 · 金华. */
  under: Spot | null
}

export interface Region extends Spot {
  cities: City[]
}

export interface CountryPlaces {
  regions: Region[]
  /** Every city in the country, region by region. */
  cities: City[]
}

/** A place's name in the app's language. */
export const spotName = (spot: Spot): string => (isZh() && spot.zh[0]) || spot.en[0] || spot.zh[0] || ''

/** Whether this is a name of the place, however it was typed: 广东, 广东省, guangdong. */
export const isNamed = (spot: Spot, text: string): boolean => {
  const key = cityKey(text)
  return key !== '' && spot.hay.split('|').includes(key)
}

// --- Building it -----------------------------------------------------------------

const PEOPLES =
  '各族|蒙古族|蒙古|回族|藏族|维吾尔|苗族|彝族|壮族|布依族|朝鲜族|满族|侗族|瑶族|白族|土家族|哈尼族|哈萨克|傣族|黎族|傈僳族|佤族|畲族|拉祜族|水族|东乡族|纳西族|景颇族|柯尔克孜|土族|达斡尔族|仫佬族|羌族|布朗族|撒拉族|毛南族|仡佬族|锡伯|阿昌族|普米族|塔吉克|怒族|鄂温克族|德昂族|保安族|裕固族|京族|独龙族|鄂伦春族|基诺族'
const PEOPLE = new RegExp(`(${PEOPLES})族?$`)

/**
 * A Chinese place as people say it: 广东省 → 广东, 恩施土家族苗族自治州 → 恩施,
 * 阳朔县 → 阳朔. The same rule scripts/places.mjs uses for the pinyin, so the
 * name kept is the one the English was made from. A name that would be one
 * character (沛县) stays whole.
 */
function bare(name: string): string {
  let short = name.replace(/自治(区|州|县|旗)$/, '')
  while (PEOPLE.test(short) && short.replace(PEOPLE, '').length >= 2) short = short.replace(PEOPLE, '')
  short = short.replace(/(特别行政区|林区|新区|地区|矿区|特区|省|市|区|县|盟|旗)$/, '')
  return short.length >= 2 ? short : name
}

const names = (text: string): string[] => text.split('|').filter(Boolean)

/**
 * What a place's Chinese name loses when it is said, outside China: 普吉府 is
 * 普吉, 沙巴州 沙巴, 斗湖县 斗湖, 大阪府 and 京都市 大阪 and 京都, 首尔特别市 首尔.
 * Not 北海道's 道, and not when what is left is one character or only says
 * which way it lies: 西部省 stays 西部省, not 西部.
 */
const SUFFIX = /(特别自治道|特別自治道|特别自治市|特別自治市|特别市|特別市|广域市|廣域市|特别行政区|自治区|自治州|都|府|省|州|县|縣|市)$/
const ONLY_WHERE = /^[东西南北中央部方上下大内外東內]+$/
function said(name: string): string {
  const short = name.replace(SUFFIX, '')
  return short.length >= 2 && !ONLY_WHERE.test(short) ? short : name
}

/** What the Seasons cards of one country call things, for naming the places. */
interface Known {
  /** Each name a card gives, in Chinese, and how early it comes: 曼谷 0, 大城 1. */
  order: Map<string, number>
  /** The Chinese for an English name, lower-cased: bangkok → 曼谷. */
  zhOf: Map<string, string>
}

/**
 * A place by the names it is known by, the one to show first. That is the
 * one the Seasons cards use for it where they name it — 曼谷, which the place
 * list has only in English; 普吉, not 普吉府; 亚庇, not 哥打基纳巴卢 — and
 * otherwise the shortest way of saying it.
 */
function spot(place: Place, country: string, known: Known): Spot {
  let zh = names(place.zh)
  zh = [...new Set([...zh.map(country === 'CN' ? bare : said), ...zh])]
  const en = names(place.en)
  const ours = en.map((n) => known.zhOf.get(n.toLowerCase())).find(Boolean) ?? zh.find((n) => known.order.has(n))
  if (ours) zh = [ours, ...zh.filter((n) => n !== ours)]
  const ranks = zh.map((n) => known.order.get(n)).filter((n): n is number => n !== undefined)
  return { zh, en, hay: [...zh, ...en].map(cityKey).join('|'), rank: ranks.length ? Math.min(...ranks) : null }
}

const keyOf = (s: Spot) => `${s.zh[0] ?? ''}|${s.en[0] ?? ''}`

/** How far down the regions are, where it is not the top. */
const REGION_DEPTH: Record<string, number> = { PH: 1 }

type Words = Record<string, { region: string; cities: string[] }>

const AIRPORTS_ZH = airportsZh as Record<string, string>
const AIRPORTS_EN = airportsEn as Record<string, string>

function build(places: Map<string, Place[]>, cards: Destination[], words: Words): Map<string, CountryPlaces> {
  const byCountry = new Map<string, Place[][]>()
  // The names the cards themselves use, country by country: 曼谷, 普吉, 亚庇.
  const knownIn = new Map<string, Known>()
  for (const card of cards) {
    // A card across a border mixes its countries' places with nothing to tell them apart.
    if (card.countries.length !== 1) continue
    const list = places.get(card.id)
    if (!list) continue
    const country = card.countries[0]
    const lists = byCountry.get(country) ?? byCountry.set(country, []).get(country)!
    lists.push(list)
    const known = knownIn.get(country) ?? knownIn.set(country, { order: new Map(), zhOf: new Map() }).get(country)!
    // The English file names the same towns in the same order.
    const en = words[card.id]
    const pairs: [string, string | undefined][] = [
      [card.region, en?.region],
      ...card.cities.map((zh, i): [string, string | undefined] => [zh, en?.cities[i]]),
    ]
    for (const [zh, english] of pairs) {
      if (!known.order.has(zh)) known.order.set(zh, known.order.size)
      if (english && !known.zhOf.has(english.toLowerCase())) known.zhOf.set(english.toLowerCase(), zh)
    }
    // And the airports it is flown to: 东京·成田 is Tokyo·Narita, so Tokyo is 东京.
    for (const code of [...card.airports, ...(card.via?.airports ?? [])]) {
      const zh = AIRPORTS_ZH[code]?.split('·')[0]
      const english = AIRPORTS_EN[code]?.split('·')[0]
      if (zh && english && !known.zhOf.has(english.toLowerCase())) known.zhOf.set(english.toLowerCase(), zh)
    }
  }

  const out = new Map<string, CountryPlaces>()
  for (const [country, lists] of byCountry) {
    const known = knownIn.get(country)!
    const regions = new Map<string, Region>()
    const loose = new Map<string, City>()
    // Singapore, Malta and Slovenia keep their towns at the top, with nothing
    // under most of them: those are cities, and the country has no regions.
    let roots = 0
    let parents = 0
    for (const list of lists) {
      const hasChild = new Set(list.map((p) => p.parent))
      list.forEach((p, i) => {
        if (p.parent < 0) {
          roots++
          if (hasChild.has(i)) parents++
        }
      })
    }
    const flat = parents < roots / 2

    // The Philippines files its towns under a province under a region, and the
    // province is what people say: Palawan, Cebu, not Mimaropa.
    const top = REGION_DEPTH[country] ?? 0

    for (const list of lists) {
      const depth: number[] = []
      const regionAt = new Map<number, Region>()
      const cityAt = new Map<number, City>()
      list.forEach((p, i) => {
        depth[i] = p.parent < 0 ? 0 : depth[p.parent] + 1
        const s = spot(p, country, known)
        if (!s.zh.length && !s.en.length) return
        if (flat) {
          if (!loose.has(keyOf(s))) loose.set(keyOf(s), { ...s, region: null, minor: false, under: null })
          return
        }
        if (depth[i] === top) {
          const key = keyOf(s)
          const region = regions.get(key) ?? regions.set(key, { ...s, cities: [] }).get(key)!
          regionAt.set(i, region)
          // 北京 is a city as much as a region: offered first, and its districts after.
          if (country === 'CN' && /市$/.test(names(p.zh)[0] ?? '') && !region.cities.length) {
            region.cities.push({ ...s, region, minor: false, under: null })
          }
          return
        }
        const region = regionAt.get(p.parent)
        const parentCity = cityAt.get(p.parent)
        let city: City | null = null
        if (region) {
          const municipal = country === 'CN' && /市$/.test(region.zh.at(-1) ?? '')
          city = { ...s, region, minor: municipal && s.rank === null, under: null }
        } else if (parentCity && country === 'CN' && /[市县旗]$/.test(names(p.zh)[0] ?? '')) {
          // A 县 or 县级市, not a 区: 阳朔 and 义乌 are where people go, 天河区 is
          // part of 广州. Listed with the cities when a card names it (阳朔).
          city = { ...s, region: parentCity.region, minor: s.rank === null, under: parentCity }
        }
        if (!city) return
        cityAt.set(i, city)
        const home = city.region!
        const twin = home.cities.find((c) => keyOf(c) === keyOf(city!))
        if (twin) cityAt.set(i, twin)
        else home.cities.push(city)
      })
    }

    // In the order the file keeps: China's own, from 北京, and elsewhere the
    // towns biggest first. The picker sorts other countries' regions by name.
    const regionList = [...regions.values()]
    const cities = flat ? [...loose.values()] : regionList.flatMap((r) => r.cities)
    out.set(country, { regions: regionList, cities })
  }
  return out
}

let built: Map<string, CountryPlaces> | null = null
let building: Promise<Map<string, CountryPlaces>> | null = null

function load(): Promise<Map<string, CountryPlaces>> {
  building ??= Promise.all([placesByCard(), cardsInChinese(), import('../seasons/destinations.en.json')])
    .then(([places, cards, words]) => (built = build(places, cards, words.default as unknown as Words)))
    .catch((error: unknown) => {
      // Let the next picker try again rather than remembering the failure.
      building = null
      throw error
    })
  return building
}

/**
 * A country's regions and cities, once they are in. Fetched the first time a
 * picker opens (`wanted`), and kept for the rest of the visit. `data` is null
 * while loading, after a failure, and for a country there is nothing on.
 */
export function useCountryPlaces(
  country: string | null,
  wanted: boolean,
): { data: CountryPlaces | null; loading: boolean; failed: boolean } {
  const [, setArrived] = useState(0)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!wanted || built) return
    let live = true
    setFailed(false)
    load()
      .then(() => live && setArrived((n) => n + 1))
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [wanted])
  return {
    data: (country && built?.get(country)) || null,
    loading: wanted && !built && !failed,
    failed,
  }
}

/** The region a name is, if this country has one by that name. */
export const findRegion = (data: CountryPlaces | null, text: string): Region | null =>
  data?.regions.find((region) => isNamed(region, text)) ?? null

/** The regions a city of this name is in — 朝阳 is in 北京 and in 辽宁. */
export const regionsOfCity = (data: CountryPlaces | null, text: string): Region[] =>
  [...new Set((data?.cities ?? []).filter((city) => city.region && isNamed(city, text)).map((city) => city.region!))]
