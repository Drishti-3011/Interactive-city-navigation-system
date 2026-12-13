# MetroPath — City Navigation System

A browser-based educational demo combining graph algorithms, sorting, and string matching.

## Run
Open `index.html` in a browser, or publish the repository with GitHub Pages:
1. Upload `index.html`, `style.css`, and `app.js` to the repository root.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/(root)`, then Save.

## Features
- Weighted undirected city graph stored as an adjacency list.
- Dijkstra shortest path with route reconstruction and total distance.
- Merge Sort and Quick Sort for sample route ranking by distance, travel time, or stops.
- Brute Force and Rabin-Karp substring search over destination names.
- Add locations and weighted roads dynamically.
- Runtime measurements for route, sorting, and search operations.

## Algorithms and complexity
- Dijkstra here uses a simple scan to choose the next minimum-distance vertex: O(V² + E) time and O(V) auxiliary space. A min-priority queue can improve this to O((V+E) log V).
- Merge Sort: O(n log n) time and O(n) extra space.
- Quick Sort: average O(n log n), worst O(n²).
- Brute Force substring matching: O(nm) per destination in the worst case.
- Rabin-Karp: average O(n+m), worst O(nm) due to hash collisions and verification.

## Notes
This is a schematic educational city network with illustrative distances and route-time examples, not live map data or turn-by-turn GPS navigation. Added locations and roads remain in the current page session and reset on reload.
