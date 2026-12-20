Pause-map tiles, zoom 0 to 6
============================

The game's pause map as the site's tile pyramid: 256 px PNG tiles in z/x/y folders, zoom 0 (one tile) to zoom 6 (3,584 tiles, 14,336 x 16,384 px in all).

Source: the game's own files, GTA 6 build 1.0.2.1 (Xbox; the PS5 package is the same version).
Files: 4,781 (4,781 .png), 16.0 MB before zipping.

Tiles are tiles/{z}/{x}/{y}.png. Game position to zoom-0 pixel: px = (x + 14336) / 96, py = (13312 - y) / 96; multiply by 2^z at zoom z.

What you can do with it: Run your own interactive map (Leaflet or OpenLayers read z/x/y tiles directly), print districts.

From LeonidaPedia, https://leonidapedia.wiki/downloads/ (catalog with sizes and SHA-256: https://leonidapedia.wiki/downloads/index.json).
