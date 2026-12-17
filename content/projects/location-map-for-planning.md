---
title: "Seeing the market on a map"
period: "Dec 2025 to Apr 2026"
role: "Staff Software Engineer at Farmio"
stack: ["TypeScript", "React", "Next.js", "MapLibre", "deck.gl"]
summary: "A fast map of every store we serve, with search, filters and colours for planning where to grow."
cover: /work/location-map-for-planning/cover.webp
coverAlt: "A map of Singapore with invented stores marked in different colours."
coverCaption: "Map data from OpenStreetMap and CARTO."
---

## The problem

A food supplier's costs follow the road. Ten stores on one street can share a van. Ten stores across a city need ten trips.

Our customer list held every address, sorted by name. A list can tell you that two stores are in the same city. It takes a map to show that they share a street, or that a busy district has only one of our customers in it.

## What I built

I built a map inside the supplier portal that draws every store in a market.

- **Search** by name, address, city or postal code.
- **Filter** by type of business, such as restaurants, retailers or caterers.
- **Colour** by type, or give each customer its own colour to see how one chain is spread.
- **Open a marker** to see which stores are there.

![Silent clip: a map of stores zooms in, the colours change from type to customer, then a filter leaves only food service businesses.](/work/location-map-for-planning/01-walkthrough.mp4 "Zoom, recolour and filter. Real screens, invented stores. Map data from OpenStreetMap and CARTO.")

## Key decisions

**Draw with the graphics card.** Most web maps create a page element for every marker and slow down as the count grows. I used deck.gl, which draws all the markers together, so the map stays smooth with every store on it.

**Group by real distance.** Several stores can share one building. The map gathers those close together into a single marker with a count, based on the metres between them. The same method works in Hong Kong, which has no postal codes.

![The map with its filter panel and stores marked across Singapore.](/work/location-map-for-planning/02-planning-map.webp "Filters on the left, stores on the map. Real screen, invented stores. Map data from OpenStreetMap and CARTO.")

**Open on the right city.** The map reads which business the user belongs to and starts there. A Hong Kong user sees Hong Kong. Search terms, filters and colours are kept in the link, so a colleague who opens it sees the same view.

![The same map opened for the Hong Kong business, centred on the city.](/work/location-map-for-planning/03-hong-kong-map.webp "The same page for the second market. Real screen, invented stores. Map data from OpenStreetMap and CARTO.")

## Result

Planning and leadership can look at our coverage together, on one live map. The same map component also powers delivery planning.

## Credit

I designed and built the map.
