# v3.3 hero trip

Queried 2026-12-07 (Europe/Oslo). Client header: `ET-Client-Name: studentchat-landing`.

## From / to

- From: **Vogts gate 46, Oslo** (vegadresse, Torshov). Entur geocoder id `285789920`, coordinates 59.934497, 10.764116. A real residential street, not anyone's private address on this project.
- To: **Elvebakken videregående skole**, Vestre Elvebakke 3, Oslo. Geocoder `OSM:TopographicPlace:286017265`, coordinates 59.918991, 10.753255.

## Query

`POST https://api.entur.io/journey-planner/v3/graphql`

Arrive by 08:15 on Tuesday 8 December 2026 (`arriveBy: true`, `dateTime: "2026-12-08T08:15:00+01:00"`), coordinates as above, `numTripPatterns: 6`.

```graphql
query {
  trip(
    from: { name: "Vogts gate 46, Oslo", coordinates: { latitude: 59.934497, longitude: 10.764116 } }
    to: { name: "Elvebakken videregående skole", coordinates: { latitude: 59.918991, longitude: 10.753255 } }
    dateTime: "2026-12-08T08:15:00+01:00"
    arriveBy: true
    numTripPatterns: 6
  ) {
    tripPatterns { aimedStartTime aimedEndTime duration walkDistance
      legs { mode aimedStartTime aimedEndTime duration distance
        fromPlace { name } toPlace { name } line { publicCode name } } }
  }
}
```

## Chosen pattern (pattern 5)

Leave 07:47:03, arrive 08:02:44, 15 min 41 s, 585 m of walking.

| Leg | From | To | Times | Notes |
|---|---|---|---|---|
| Walk | Vogts gate 46, Oslo | Torshov | 07:47–07:48 | 57 s, 55 m (about a minute to the stop) |
| Tram 12 | Torshov | Schous plass | 07:48–07:55 | 7 min, 1651 m |
| Walk | Schous plass | Elvebakken videregående skole | 07:55–08:02 | 7 min 44 s, 530 m |

Other patterns the same morning, same walk, different trikk: line 15 at 07:54 (arrive 08:08) and line 18 at 07:51 (arrive 08:05). The 07:48 departure of line 12 was used because it still arrives with a quarter of an hour to spare before 08:15.

The bubble says "trikk 12", not "buss", because that is what Entur returned.

## Weather

`GET https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=59.919001&lon=10.752918`

User-Agent: `studentchat-landing/v3.3 github.com/ganya002/studentchat-landing`. Forecast updated 2026-12-07T07:29:48Z.

For Tuesday 8 December 2026 at Elvebakken: clear and cold in the morning (about −1 to −2 °C at 07–09), partly cloudy from late morning, **no precipitation all day**. The bubble follows that: «Klart og kaldt, et par minus. Ingen nedbør.»
