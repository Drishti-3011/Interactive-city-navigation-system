
/* METROPATH - CITY NAVIGATION SYSTEM
   Graph Algorithms, Sorting and String Matching
*/

const graph = new Map();
let selectedPath = [];

// 1. CREATE CITY LOCATIONS
const initialLocations = [
  "Central Station", "Airport", "City Mall", "University",
  "City Hospital", "Bus Terminal", "Tech Park",
  "Railway Colony", "River Bridge", "Market Square"
];

initialLocations.forEach(name => graph.set(name, []));

// 2. CREATE WEIGHTED ROADS
const initialRoads = [
  ["Central Station", "Airport", 12],
  ["Central Station", "City Mall", 5],
  ["Central Station", "University", 8],
  ["Airport", "Tech Park", 7],
  ["City Mall", "Market Square", 4],
  ["City Mall", "City Hospital", 6],
  ["University", "Tech Park", 5],
  ["University", "Railway Colony", 3],
  ["City Hospital", "Bus Terminal", 4],
  ["Bus Terminal", "River Bridge", 6],
  ["Market Square", "River Bridge", 5],
  ["Railway Colony", "Market Square", 7],
  ["Central Station", "Bus Terminal", 10],
  ["City Hospital", "Market Square", 3],
  ["River Bridge", "Airport", 9]
];

function connectRoad(a, b, distance) {
  graph.get(a).push({ node: b, distance });
  graph.get(b).push({ node: a, distance });
}

initialRoads.forEach(([a, b, d]) => connectRoad(a, b, d));

// 3. DIJKSTRA SHORTEST PATH
function dijkstra(start, end) {
  const distances = {};
  const previous = {};
  const visited = new Set();

  graph.forEach((_, node) => {
    distances[node] = Infinity;
    previous[node] = null;
  });

  distances[start] = 0;

  while (visited.size < graph.size) {
    let current = null;
    let smallest = Infinity;

    graph.forEach((_, node) => {
      if (!visited.has(node) && distances[node] < smallest) {
        smallest = distances[node];
        current = node;
      }
    });

    if (current === null) break;
    if (current === end) break;

    visited.add(current);

    graph.get(current).forEach(edge => {
      const newDistance = distances[current] + edge.distance;

      if (newDistance < distances[edge.node]) {
        distances[edge.node] = newDistance;
        previous[edge.node] = current;
      }
    });
  }

  if (distances[end] === Infinity) return null;

  const path = [];
  let current = end;

  while (current !== null) {
    path.unshift(current);
    current = previous[current];
  }

  return {
    path,
    distance: distances[end],
    stops: path.length - 1,
    time: Math.round(distances[end] * 2)
  };
}

// 4. MERGE SORT
function mergeSort(array, key) {
  if (array.length <= 1) return array;

  const middle = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, middle), key);
  const right = mergeSort(array.slice(middle), key);

  const result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i][key] <= right[j][key]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return result.concat(left.slice(i), right.slice(j));
}

// 5. QUICK SORT
function quickSort(array, key) {
  if (array.length <= 1) return array;

  const pivot = array[array.length - 1][key];
  const smaller = [];
  const larger = [];

  for (let i = 0; i < array.length - 1; i++) {
    if (array[i][key] <= pivot) {
      smaller.push(array[i]);
    } else {
      larger.push(array[i]);
    }
  }

  return [
    ...quickSort(smaller, key),
    array[array.length - 1],
    ...quickSort(larger, key)
  ];
}

// 6. BRUTE FORCE STRING MATCHING
function bruteForce(text, pattern) {
  text = text.toLowerCase();
  pattern = pattern.toLowerCase();

  const matches = [];

  for (let i = 0; i <= text.length - pattern.length; i++) {
    let j = 0;

    while (j < pattern.length && text[i + j] === pattern[j]) {
      j++;
    }

    if (j === pattern.length) matches.push(i);
  }

  return matches;
}

// 7. RABIN-KARP STRING MATCHING
function rabinKarp(text, pattern) {
  text = text.toLowerCase();
  pattern = pattern.toLowerCase();

  const matches = [];
  const prime = 101;
  const base = 256;
  const m = pattern.length;
  const n = text.length;

  if (!m || m > n) return matches;

  let patternHash = 0;
  let textHash = 0;
  let power = 1;

  for (let i = 0; i < m - 1; i++) {
    power = (power * base) % prime;
  }

  for (let i = 0; i < m; i++) {
    patternHash = (base * patternHash + pattern.charCodeAt(i)) % prime;
    textHash = (base * textHash + text.charCodeAt(i)) % prime;
  }

  for (let i = 0; i <= n - m; i++) {
    if (patternHash === textHash &&
        text.substring(i, i + m) === pattern) {
      matches.push(i);
    }

    if (i < n - m) {
      textHash = (
        base * (textHash - text.charCodeAt(i) * power) +
        text.charCodeAt(i + m)
      ) % prime;

      if (textHash < 0) textHash += prime;
    }
  }

  return matches;
}

// 8. UPDATE SELECT DROPDOWNS
function updateSelectors() {
  const names = [...graph.keys()];

  ["start", "end", "roadFrom", "roadTo"].forEach(id => {
    const select = document.getElementById(id);
    if (!select) return;

    const oldValue = select.value;

    select.innerHTML = names.map(name =>
      `<option value="${name}">${name}</option>`
    ).join("");

    if (names.includes(oldValue)) select.value = oldValue;
  });
}

// 9. UPDATE STATISTICS
function updateStats() {
  document.getElementById("locationCount").textContent = graph.size;
  document.getElementById("statLocations").textContent = graph.size;

  const roadCount = [...graph.values()]
    .reduce((sum, edges) => sum + edges.length, 0) / 2;

  document.getElementById("statRoads").textContent = roadCount;
}

// 10. DISPLAY ADJACENCY LIST
function renderAdjacency() {
  const output = document.getElementById("adjacency");

  output.innerHTML = [...graph.entries()].map(([name, edges]) => `
    <div class="concept">
      <b>${name}</b>
      <p>${edges.length
        ? edges.map(e => `${e.node} (${e.distance} km)`).join(" • ")
        : "No connected roads"
      }</p>
    </div>
  `).join("");
}

// 11. DRAW CITY MAP
function drawMap() {
  const svg = document.getElementById("cityMap");
  const names = [...graph.keys()];

  const positions = [
    [90, 65], [350, 45], [210, 130], [430, 145],
    [100, 235], [300, 285], [560, 65], [560, 210],
    [430, 315], [650, 310]
  ];

  const coords = {};
  names.forEach((name, i) => {
    coords[name] = positions[i] || [
      70 + (i % 5) * 135,
      80 + Math.floor(i / 5) * 170
    ];
  });

  let lines = "";
  let nodes = "";

  graph.forEach((edges, name) => {
    edges.forEach(edge => {
      if (names.indexOf(name) < names.indexOf(edge.node)) {
        const [x1, y1] = coords[name];
        const [x2, y2] = coords[edge.node];

        const selected = selectedPath.length > 1 &&
          selectedPath.some((n, i) =>
            i < selectedPath.length - 1 &&
            ((n === name && selectedPath[i + 1] === edge.node) ||
             (n === edge.node && selectedPath[i + 1] === name))
          );

        lines += `
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
            stroke="${selected ? '#e8a23a' : '#9aa9bd'}"
            stroke-width="${selected ? 5 : 2}" />
          <text x="${(x1+x2)/2}" y="${(y1+y2)/2 - 7}"
            font-size="10" fill="#718096">${edge.distance}</text>
        `;
      }
    });
  });

  names.forEach(name => {
    const [x, y] = coords[name];
    nodes += `
      <circle cx="${x}" cy="${y}" r="7" fill="#2676c9"/>
      <text x="${x}" y="${y + 19}" text-anchor="middle"
        font-size="10" fill="currentColor">${name}</text>
    `;
  });

  svg.innerHTML = lines + nodes;
}

// 12. RENDER DASHBOARD
function render() {
  updateSelectors();
  updateStats();
  renderAdjacency();
  drawMap();
}

// 13. FIND SHORTEST ROUTE
function findRoute() {
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;
  const output = document.getElementById("routeResult");

  if (!start || !end) return;

  if (start === end) {
    output.textContent = "Choose two different locations.";
    return;
  }

  const startTime = performance.now();
  const result = dijkstra(start, end);
  const duration = (performance.now() - startTime).toFixed(4);

  if (!result) {
    output.textContent = "No route found between these locations.";
    return;
  }

  selectedPath = result.path;

  output.innerHTML = `
    <h3>Shortest Route Found</h3>
    <p><strong>Route:</strong> ${result.path.join(" → ")}</p>
    <p><strong>Total Distance:</strong> ${result.distance} km</p>
    <p><strong>Estimated Travel Time:</strong> ${result.time} minutes</p>
    <p><strong>Number of Stops:</strong> ${result.stops}</p>
  `;

  document.getElementById("statDistance").textContent =
    result.distance + " km";

  document.getElementById("statRoute").textContent =
    result.path.join(" → ");

  document.getElementById("statTime").textContent =
    duration + " ms";

  renderRoutes();
  drawMap();
}

// 14. SAMPLE ROUTES FOR SORTING
let routes = [
  { path: "Central Station → City Mall", distance: 5, time: 10, stops: 1 },
  { path: "University → Railway Colony", distance: 3, time: 6, stops: 1 },
  { path: "Airport → Tech Park", distance: 7, time: 14, stops: 1 },
  { path: "City Hospital → Market Square", distance: 3, time: 6, stops: 1 }
];

// 15. DISPLAY SORTED ROUTES
function renderRoutes(data = routes) {
  document.getElementById("routeTable").innerHTML =
    data.map(route => `
      <tr>
        <td>${route.path}</td>
        <td>${route.distance} km</td>
        <td>${route.time} min</td>
        <td>${route.stops}</td>
      </tr>
    `).join("");
}

// 16. SORT ROUTES
function sortRoutes() {
  const metric = document.getElementById("sortMetric").value;
  const algorithm = document.getElementById("sortAlgorithm").value;

  const startTime = performance.now();

  const sorted = algorithm === "merge"
    ? mergeSort([...routes], metric)
    : quickSort([...routes], metric);

  const duration = (performance.now() - startTime).toFixed(4);

  renderRoutes(sorted);

  document.getElementById("sortInfo").textContent =
    `${algorithm === "merge" ? "Merge Sort" : "Quick Sort"} completed in ${duration} ms. Sorted by ${metric}.`;
}

// 17. SEARCH DESTINATIONS
function searchPlaces() {
  const query = document.getElementById("searchText").value.trim();
  const method = document.getElementById("searchAlgorithm").value;
  const output = document.getElementById("searchResult");

  if (!query) {
    output.textContent = "Please enter a destination name.";
    return;
  }

  const startTime = performance.now();
  const names = [...graph.keys()];

  const bruteMatches = names.filter(name =>
    bruteForce(name, query).length > 0
  );

  const rkMatches = names.filter(name =>
    rabinKarp(name, query).length > 0
  );

  const duration = (performance.now() - startTime).toFixed(4);

  let result = [];

  if (method === "brute") {
    result = bruteMatches;
  } else if (method === "rk") {
    result = rkMatches;
  } else {
    result = [...new Set([...bruteMatches, ...rkMatches])];
  }

  output.innerHTML = `
    <h3>Search Results</h3>
    ${result.length
      ? result.map(name => `<p>📍 ${name}</p>`).join("")
      : "<p>No matching destination found.</p>"
    }
    <p><strong>Algorithm:</strong> ${
      method === "both" ? "Brute Force and Rabin-Karp" :
      method === "brute" ? "Brute Force" : "Rabin-Karp"
    }</p>
    <p><strong>Search time:</strong> ${duration} ms</p>
    ${method === "both" ? `
      <p>Brute Force matches: ${bruteMatches.length}</p>
      <p>Rabin-Karp matches: ${rkMatches.length}</p>
    ` : ""}
  `;
}

// 18. ADD NEW LOCATION
function createLocation() {
  const input = document.getElementById("newLocation");
  const name = input.value.trim();

  if (!name) {
    alert("Please enter a location name.");
    return;
  }

  if (graph.has(name)) {
    alert("This location already exists.");
    return;
  }

  graph.set(name, []);
  input.value = "";

  document.getElementById("editMessage").textContent =
    `${name} added successfully! Now connect it with a road.`;

  render();
}

// 19. ADD NEW ROAD
function createRoad() {
  const from = document.getElementById("roadFrom").value;
  const to = document.getElementById("roadTo").value;
  const distance = Number(
    document.getElementById("roadDistance").value
  );

  const message = document.getElementById("editMessage");

  if (!from || !to || from === to ||
      !Number.isFinite(distance) || distance <= 0) {
    message.textContent = "Please select two different locations and enter a valid distance.";
    return;
  }

  if (graph.get(from).some(edge => edge.node === to)) {
    message.textContent = "A road already connects these locations.";
    return;
  }

  connectRoad(from, to, distance);

  document.getElementById("roadDistance").value = "";
  message.textContent =
    `Road created between ${from} and ${to}: ${distance} km.`;

  render();
}

// 20. CONNECT ALL BUTTONS
document.addEventListener("DOMContentLoaded", () => {
  render();
  renderRoutes();

  document.getElementById("findRoute")
    .addEventListener("click", findRoute);

  document.getElementById("sortRoutes")
    .addEventListener("click", sortRoutes);

  document.getElementById("searchPlaces")
    .addEventListener("click", searchPlaces);

  document.getElementById("addLocation")
    .addEventListener("click", createLocation);

  document.getElementById("addRoad")
    .addEventListener("click", createRoad);
});
