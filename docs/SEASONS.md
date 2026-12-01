# Seasons, every year

**Seasons** is the travel calendar — 全球旅行月历. It covers 294 destinations:
every Chinese province, the big countries split by region, and 119 countries
and territories in all. Each is rated month by month, with a line about every
month, what is in flower or in season, what to avoid and how to go.

## The short version

**The year turns by itself.** Pick 2027 at the top of the screen and every
festival that moves — Chinese New Year, Ramadan and the two Eids, Easter,
Carnival, Holy Week, Mid-Autumn, the lunar temple fairs — lands on its 2027
date, in the right month, and the public holidays in each destination's
sheet are 2027's. Nobody edits anything for that.

**Two things are worth an hour once a year**, in the autumn before the year
starts: adding the next year's one-off events, and reading the sentences
that can go out of date — visas, fees, closures. `npm run seasons` lists
both. See *The yearly read-through* below.

## Where everything comes from

| What | Kept in | Changes each year? |
| --- | --- | --- |
| Ratings, the line for each month, climate, tips | `src/seasons/destinations.json` | No — the weather is the weather |
| Highlights on fixed dates: cherry blossom, lavender, Oktoberfest | `destinations.json`, as months | No |
| Highlights on a moving date: Chinese New Year, Eid, Easter, Carnival | `destinations.json`, as a **rule** | **Worked out on the phone** for the year on screen |
| One-off events: an Olympics, an eclipse, a World Cup | `src/seasons/events.json`, under the year | **Added once a year**, by hand |
| A destination's public holidays, and its state's where `holidayRegion` names one | The same source as the calendar (`src/lib/holidays.ts`) | **Worked out on the phone**; Malaysia from the gazette |
| The airports each destination is flown to, and the one a train ride away | `destinations.json` (`airports`, `via`), names in `src/seasons/airports.json` | No — airports do not move |
| Where Kuala Lumpur flies without a change of plane | `src/seasons/flights.json` | **Read through once a year** — routes open and close |
| Every other province, city and district, and the card each is on | `src/seasons/places.json`, written by `npm run places` from `scripts/places-map.mjs` | Rarely — **rebuild once a year** |
| Each card's pin on the map, and the towns that place an OpenStreetMap find on a card | `src/seasons/points.json`, written by the same `npm run places` | Rarely — with `places.json` |

## How a moving festival works

A highlight that follows the moon or Easter carries a `rule` instead of fixed
months, in the date-holidays library's own grammar — the library that already
puts public holidays on the calendar:

```json
{ "m": [1, 2], "t": "春节庙会与各大公园灯会", "rule": "chinese 01-0-01", "days": 15 }
{ "m": [3], "t": "开斋节：前后约一周返乡潮", "rule": "1 Shawwal", "offset": -3, "days": 7 }
{ "m": [2, 3], "t": "里约狂欢节桑巴大游行", "rule": "easter -51", "days": 6 }
```

- `rule` — the day it is anchored to. `chinese MM-0-DD` and `korean …` and
  `vietnamese …` are lunar dates; `1 Ramadan`, `1 Shawwal`, `10 Dhu al-Hijjah`
  are Hijri; `easter`, `easter -47` (Shrove Tuesday), `easter 60` (Corpus
  Christi) and `orthodox -7` count from Easter; `15 Nisan` and `1 Tishrei` are
  Hebrew.
- `offset` — days from that date to the first day. The flower fair before New
  Year is `-3`.
- `days` — how long it runs. One when left out.
- `m` — the months in a usual year. Shown only for the moment it takes the
  library to load the first time, and kept so the file reads sensibly on its
  own.

The Hijri dates are worked out by arithmetic; the real day is declared when
the moon is seen and can be a day either side, so the app writes them as 约3月9日.

A festival does not stop at New Year. Each year is worked out together with
the year either side of it, so Ramadan that begins on 26 December 2030 is on
January's cards in 2031 as well as December's in 2030, labelled with the year
it started in.

Ramadan itself is a highlight in every destination where it changes the trip
(the Gulf, Egypt, Morocco, Tunisia, Jordan, Iran, Türkiye, the Maldives), so
the year's dates are on the sheet; the tips point there rather than saying
when it falls.

Hindu, Thai, Tibetan and Balinese festivals (Diwali, Holi, Loy Krathong,
Losar, Nyepi) have no rule the library can work out. They keep their usual
months and say *每年日期不同* in the text.

**No year is ever written into `destinations.json`.** A sentence that says
"2027年" is right once and wrong every year after, so the check refuses it.
A date that belongs to one year goes in `events.json`; one that comes round
every year gets a rule.

## Direct or a change of plane

Under the area chips is a second row: **从吉隆坡 · 全部 · 直飞 · 要转机**.
Each card says how it is got to, and the sheet says it in full under 怎么去.

It comes from two things kept apart because they age differently. Every
destination names its airports, which do not move:

```json
"airports": ["SDJ", "AOJ", "AXT", "HNA", "GAJ"],
"via": { "airports": ["NRT", "HND"], "t": "东京坐新干线到仙台约1.5小时、青森约3小时" },
```

`airports` is where you land for the place itself. `via` is only for where
the usual way in is overland from a bigger airport — Huangshan by train from
Hangzhou, Kyrgyzstan by road from Almaty — and says how to go on. It is not
for anywhere a second flight is the normal way: Jiuzhaigou is flown to from
Chengdu, so it has no `via`. The Chinese name of every code is in
`airports.json`; a city with two airports writes them 东京·成田, so a card can
say just 东京.

`flights.json` is the routes, which do change:

```json
"checked": "2026-10",
"from": "吉隆坡",
"home": ["KUL", "SZB"],
"direct": [
  "ADL", "AKL", "ALA", "ALG", …,
  "BAH", "BAR", "BDJ", …,
  …
],
"stop": { "ADD": "新加坡", "CGQ": "福州", "DLC": "南京", "LHW": "昆明", "TYN": "昆明" },
"seasonal": ["CTS", "HFE"],
"charter": ["DNH", "DSN", "TXN"]
```

- `direct` — nonstop from KLIA or Subang, a line for each first letter, so a
  route opened or dropped is a change to one line.
- `stop` — the same plane all the way, landing on the way in the city named.
  In China that first landing is where everyone clears immigration.
- `seasonal` — flown some months only, like AirAsia X to Sapporo.
- `charter` — sold mostly with tours.

A place is **直飞** when any of these reach one of its airports, or one of its
`via` airports, or when home is among them (KL itself, and Genting and
Cameron by road). The best one is what the card says: nonstop before a stop,
before seasonal, before a charter, and the place itself before somewhere a
train ride away. Everything else is **要转机**.

## In English

The app has an **English / 中文** switch beside Auto in the top bar (in Settings
on a phone), and Seasons follows it like every other screen. The calendar is
still written in Chinese first. The English is a second layer of words, kept
in three files beside the Chinese ones:

| Chinese | English | What the English holds |
| --- | --- | --- |
| `destinations.json` | `destinations.en.json` | The words of each place, under its id |
| `events.json` | `events.en.json` | Each year's events, the text only, in the same order |
| `airports.json` | `airports.en.json` | Every airport's name, `Tokyo·Narita` for `东京·成田` |

```json
"cn-tianjin": {
  "country": "China",
  "region": "Tianjin",
  "cities": ["Tianjin", "Jizhou"],
  "places": "Five Great Avenues, Italian Style Town, Tianjin Eye, …",
  "summary": "Best: Apr–May and Sep–Oct, mild weather for walking around",
  "climate": "…",
  "notes": ["…January…", "…", "…December…"],
  "highlights": ["…the first highlight…", "…"],
  "via": "High-speed train from Beijing to Tianjin, about 30 minutes",
  "avoid": "…",
  "tips": "…"
}
```

Only words. The ratings, the months, the rules, the airports and the area
are the Chinese file's: the English highlights are just the texts, in the
Chinese order, and each one takes its months and its rule from the Chinese
highlight in the same place. So a highlight added, removed or moved in
`destinations.json` has to be added, removed or moved in
`destinations.en.json` too — the check stops the build until it is.

The areas (中国, 东亚 …) stay the keys in Chinese; their English is in
`src/seasons/seasons.ts`. Kuala Lumpur's English name comes from its airport,
and a stopping flight's city from that city's airport, which is why every
`stop` in `flights.json` has to be a city some airport in `airports.json` is
in.

Write the English plainly and short, like the Chinese: *About 9 to 21°C*,
*Apr–May*, *early/mid/late Oct*, *(lunar calendar, the date changes every
year)*. No year in it either — and a height or a count of a thousand or more
is written with a comma, *2,050 m*, so it is never taken for one.

## The yearly read-through

Some time in the autumn, for the year about to start:

1. **See what next year holds.** `npm run seasons` prints every festival
   worked out for next year in date order, and next year's one-off events.
   (`npm run seasons -- --year 2028` for another year.)
2. **Add next year's one-off events** to `src/seasons/events.json` — an
   Olympics, a total eclipse, an expo, a World Cup — each with the
   destinations it affects:
   ```json
   "2028": [
     { "ids": ["us-california"], "m": [7, 8], "t": "洛杉矶夏季奥运会（7月14日–30日）" }
   ]
   ```
   Until a year has any, the screen says so under the list. Add each one's
   English to `src/seasons/events.en.json`, in the same order:
   ```json
   "2028": [
     "Los Angeles Summer Olympics (14–30 Jul)"
   ]
   ```
3. **Read the sentences that go out of date.** `npm run seasons -- --review`
   lists every sentence that mentions a visa, a fee, a permit, a booking, an
   opening or a closure: about 320, most of which will still be true. Change
   the ones that are not — in `destinations.en.json` as well, because the
   English does not follow by itself.
4. **Set `"reviewed"`** at the top of `destinations.json` to the month you
   did it. The screen shows it as *资料核对于…*.
5. **Read the flights through.** The *Airlines and destinations* table on
   Wikipedia's Kuala Lumpur International Airport page (and Subang's) lists
   every route, with what is starting and ending. Add what opened to
   `flights.json`, take out what stopped, and look up anything Chinese
   or new: a "direct" route to a smaller Chinese city often stops on the way,
   and goes under `stop` — Lanzhou, listed as direct in 2026, stops in
   Kunming. Set `"checked"` to the month. `npm run seasons -- --flights` then
   lists every destination by how it is reached, so a place that changed side
   is easy to see, and ends with any `via` whose airport has lost its flight.
6. `npm run seasons -- --format` puts the files back in the house layout,
   and `npm run build` checks them again before anything is published.

All of it can be handed to a Claude Code session in this repository: "do the
yearly Seasons read-through for 2028" is enough for it to find this page.

## Adding or changing a destination

Each destination in `destinations.json` has this shape. `region` is the 地区
as Travel would name it — 海南, 北海道, 苏格兰 — and the country over again for
somewhere that is one place. `part` is only for a region with several
entries, so 四川 is `成都及周边`, `九寨沟黄龙` and `川西高原`, and the card says
四川·九寨沟黄龙. `cities` is the 地方: the towns a trip there is made of,
shown under the name (三亚、海口、万宁 under 海南) and written into the note
when it goes on the wishlist, with the region on the wish itself. A place
that is one town — 北京, Singapore — lists just that, and its card shows its
first sights instead. `countries` is the
ISO codes the badge, the wishlist and the public holidays use — several when
it crosses a border, none for Antarctica. `holidayRegion` is optional: the
state or province of the first country, in date-holidays' codes, for the days
off only it keeps — `12` is Sabah (Kaamatan), `SCT` is Scotland (St Andrew's
Day), `LA` is Louisiana (Mardi Gras). Malaysia's codes are the gazette's,
`01` Johor to `16` Putrajaya, the same ones Settings → Calendar uses.

```json
{
  "id": "my-sabah",
  "area": "东南亚",
  "country": "马来西亚",
  "region": "沙巴",
  "countries": ["MY"],
  "holidayRegion": "12",
  "airports": ["BKI", "TWU", "SDK"],
  "cities": ["亚庇", "昆达山", "仙本那", "山打根", "斗湖"],
  "places": "亚庇、京那巴鲁神山、仙本那…",
  "summary": "最佳：6–9月避暑花海，1–2月雪祭与粉雪滑雪",
  "climate": "…",
  "ratings": [3, 3, 2, 1, 2, 3, 3, 3, 3, 2, 1, 2],
  "notes": ["…January…", "…", "…December…"],
  "highlights": [{ "m": [7], "t": "富良野薰衣草（7月中旬最盛）" }],
  "avoid": "…",
  "tips": "…"
}
```

Ratings are 3 best, 2 good, 1 possible but not the time, 0 not advisable
(typhoons, monsoon, roads closed). Every destination has at least one 3.

## Finding any place

A card names a handful of towns, but a search can be for anywhere: 顺德,
海淀区, 朝阳, Chicago, Ipoh. `src/seasons/places.json` lists everywhere else —
every 省, 市 and 区县 in China, and elsewhere every state or province and every
town of 15,000 people or more — each filed under the card it is on. A search
looks at a card's own words first, then at its places, and a card found by a
place says which one, under its name: 佛山市 · 顺德区 on 广东. 朝阳 finds both
北京 (朝阳区) and 辽宁 (朝阳市), because both are true.

Where a part of a country has no card of its own, its places go on the
nearest card and the card says so: Chicago is on New York and the Northeast
as *nearest card*, 宜宾 on 成都及周边. A country with no card at all is not
there, and in China nothing smaller than a 区县 is: 西塘 and 周庄 are 镇, and
are found only where a card names them. Development zones and industrial
parks (呼和浩特经济技术开发区) are left out; their city finds the card.

The file is about 35,000 places, so the app fetches it only once something
is typed in the search, and the cards never wait for it.

The same file is the list behind the 地区 and 城市 pickers in the schedule
and wishlist forms (`src/lib/regions.ts`): a country's regions are the top
places on its cards — the 省 in China, the states elsewhere, the provinces in
the Philippines — and a region's cities are the places under it, with China's
县 and 县级市 found by searching. A card that crosses a border is left out of
the pickers, as its places cannot be told apart by country; those countries
are typed. So a province split into more cards, or a rebuilt `places.json`,
changes the pickers too, with nothing else to update.

It is built, not written by hand. The sources are downloaded into a folder
outside the repository and read from there:

```
npm run places -- fetch ../places-data
npm run places -- build ../places-data
```

- **China**: `pca.json` from github.com/modood/Administrative-divisions-of-China,
  国家统计局's list. The English is the pinyin (`pinyin-pro`), with 内蒙古,
  西藏 and 陕西 written the usual way.
- **Everywhere else**: GeoNames (geonames.org, CC BY 4.0, credited at the
  foot of the screen) — `cities15000`, `admin1CodesASCII` and `admin2Codes`.
- **Their Chinese names**: Wikidata (CC0), asked by GeoNames number,
  simplified first, and Malaysia's own Chinese for Malaysia (亚庇).

Which card a province, state or district is on is `scripts/places-map.mjs`,
kept by hand: by 市 (and the odd 区县) for the Chinese provinces with several
cards, by state or province for the other countries with several, and `~` in
front of a card for *nearest*. The build stops on a name the data does not
have and on a division no card was given, so a new province or a renamed
state shows up as an error. Run it once a year with the read-through; the
check below makes sure every card it names still exists.

## The map, and anywhere on it

Seasons has a third view beside 这个月去哪 and 全年日历: **地图**. Every card is a
pin in the colour of the month's rating, with its name beside it once
zoomed in far enough to read, on a map as detailed as Google's: zoom in on
罗平 and the villages, roads and hills are there. The search, the areas and
the flights decide which pins show, so 樱花 in April is a map of where the
blossom is. A pin opens its card, and every card's sheet has a map of its
own, opened at a region's zoom, with a link to the same spot on Google Maps.

**The map speaks the app's language.** It is OpenStreetMap's data, cut into
tiles by OpenFreeMap (tiles.openfreemap.org — free, no key, no account) and
drawn on the phone by MapLibre, which is what lets the names be chosen: a
map that arrives as pictures has the local names painted in, Thai in
Thailand and Hangul in Korea. In Chinese a label is the place's 简体 name,
then any Chinese name it has (繁體 for most of Taiwan's small places), then
its English name — never Thai or Korean script, which helps nobody reading
Chinese. In English it is the English name, then the Latin-letter name the
tiles carry for every place. Switching the app's language relabels a map
that is open. The pins' own names are the cards', already in both
languages. Chinese is drawn with the phone's own fonts (`localIdeographFontFamily`),
as the map's fonts have only Latin letters.

The search goes one step further when asked. Under the chips is **在地图上找
「…」** (and the keyboard's search key does the same): it asks OpenStreetMap
(nominatim.openstreetmap.org) for anything with that name — a village, a
waterfall, a temple, a street — and lists what it finds with what it is,
where it is and the card it falls on: 金鸡峰丛 · 自然保护区 · 云南省 · 曲靖市 ·
罗平县 · 元阳罗平建水东川. Tapping one opens it the way Google Maps does: the
address, a map with the spot on it, how this month is there, the card, and
a button to open it in Google Maps.

Which card an OpenStreetMap place falls on:

- A country with one card: that card.
- China: the address names the 省, which picks the province's cards, and its
  市 or 区县, looked up among `places.json`'s places, picks between them —
  小金县 is 川西高原 although the rest of 阿坝 is 九寨沟. 香港 and 澳门 come back
  as China with `CN-HK` and `CN-MO` and go on their own cards.
- Anywhere else with several cards: the card of the nearest town in
  `points.json` — the towns `places.json` filed, with where they are — so a
  village is filed as its town would be, *nearest card* and all.

OpenStreetMap's rules for its search are one question a second, none while
typing, and a credit; the app asks only when the button or the search key
is pressed, waits a second between questions, keeps the answers for the
session, and credits OpenStreetMap under the results, on every map and at
the foot of the screen. What is typed goes to OpenStreetMap and nowhere else.
The map's style, tiles and fonts come from tiles.openfreemap.org each time;
the offline copy does not keep them, only MapLibre's own code. Both servers
are in the page's security policy in `vite.config.ts`, and MapLibre's
worker is bundled as a file of this site (`?worker&url` in `MapCanvas.tsx`)
so `worker-src 'self'` covers it. MapLibre is loaded only when a map is
first shown: about 290 KB gzipped, and the worker beside it.

`points.json` comes out of `npm run places -- build` with `places.json`. A
card's pin is the first of its own towns that is one of the towns on it (广州
for 广东), so a 元阳 in another province cannot pull it away; a card with no
town of 15,000 people — Koh Samui, 九寨沟, Easter Island — has its pin in
`PINS` in `scripts/places-map.mjs`, and the build says which cards need one.

## The check

`node scripts/seasons.mjs --check` runs at the start of every `npm run build`,
so a broken file stops the deploy rather than drawing a broken screen. It
refuses: a missing field, a key it does not know (`offest` for `offset` would
otherwise be ignored by the app and dropped by `--format`), a rating outside
0–3, anything but twelve months, a destination with no best month, a country
listed twice, a `holidayRegion` the library does not know, a rule it cannot
read, an event naming an id that does not exist, no city or one listed
twice, an airport that is not a
three-letter code or has no name, a route listed under two kinds, and a year
written into the evergreen file — 2027年, with or without a space. A year before 2020 is
history and is left alone: 1987年列入世界遗产 stays true.

It checks `places.json` too: every card it files a place under exists, and
every place's parent comes before it; and `points.json`: a pin for every
card, and no town off the map or on a card that is gone.

It checks the English the same way: every destination, event and airport has
its English; the same number of towns, notes and highlights, in the same
order; a `part` and a `via` exactly where the Chinese has one; a place that is
one country (新加坡 in 新加坡) named the same way round (Singapore in
Singapore); no Chinese left in it, and no year — 2027 on its own is refused,
2,050 m is not.

`--format` runs the check first and writes nothing if it fails.
