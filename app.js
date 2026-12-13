
/* CITY NAVIGATION SYSTEM
   Graph Algorithms + Sorting + String Matching
*/

// ---------- GRAPH DATA STRUCTURE ----------

const graph = new Map();

function addLocation(name) {
    name = name.trim();

    if (!name || graph.has(name)) {
        alert("Location is empty or already exists!");
        return;
    }

    graph.set(name, []);
}

function addRoad(from, to, distance) {
    distance = Number(distance);

    if (!graph.has(from) || !graph.has(to)) {
        alert("Please select valid locations.");
        return;
    }

    if (from === to || !Number.isFinite(distance) || distance <= 0) {
        alert("Enter a valid road distance.");
        return;
    }

    graph.get(from).push({ node: to, distance });
    graph.get(to).push({ node: from, distance });

    render();
}

// ---------- SAMPLE CITY MAP ----------

[
    "Central Station",
    "Airport",
    "City Mall",
    "University",
    "City Hospital",
    "Bus Terminal",
    "Tech Park",
    "Railway Colony",
    "River Bridge",
    "Market Square"
].forEach(addLocation);

[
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
    ["Tech Park", "Airport", 7],
    ["Railway Colony", "Market Square", 7],
    ["Central Station", "Bus Terminal", 10],
    ["City Hospital", "Market Square", 3],
    ["River Bridge", "Airport", 9]
].forEach(([a, b, d]) => {
    graph.get(a).push({ node: b, distance: d });
    graph.get(b).push({ node: a, distance: d });
});

// ---------- DIJKSTRA SHORTEST PATH ----------

function dijkstra(start, end) {
    const distances = {};
    const previous = {};
    const visited = new Set();

    for (const node of graph.keys()) {
        distances[node] = Infinity;
        previous[node] = null;
    }

    distances[start] = 0;

    while (visited.size < graph.size) {
        let current = null;
        let smallest = Infinity;

        for (const node of graph.keys()) {
            if (!visited.has(node) && distances[node] < smallest) {
                smallest = distances[node];
                current = node;
            }
        }

        if (current === null) break;
        if (current === end) break;

        visited.add(current);

        for (const edge of graph.get(current)) {
            const newDistance =
                distances[current] + edge.distance;

            if (newDistance < distances[edge.node]) {
                distances[edge.node] = newDistance;
                previous[edge.node] = current;
            }
        }
    }

    if (distances[end] === Infinity) {
        return null;
    }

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

// ---------- MERGE SORT ----------

function mergeSort(array, key) {
    if (array.length <= 1) return array;

    const middle = Math.floor(array.length / 2);

    const left = mergeSort(array.slice(0, middle), key);
    const right = mergeSort(array.slice(middle), key);

    const result = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i][key] <= right[j][key]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    return result.concat(left.slice(i), right.slice(j));
}

// ---------- QUICK SORT ----------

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

// ---------- BRUTE FORCE STRING MATCHING ----------

function bruteForce(text, pattern) {
    text = text.toLowerCase();
    pattern = pattern.toLowerCase();

    const matches = [];

    for (let i = 0; i <= text.length - pattern.length; i++) {
        let j = 0;

        while (
            j < pattern.length &&
            text[i + j] === pattern[j]
        ) {
            j++;
        }

        if (j === pattern.length) {
            matches.push(i);
        }
    }

    return matches;
}

// ---------- RABIN-KARP STRING MATCHING ----------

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
        patternHash =
            (base * patternHash + pattern.charCodeAt(i)) % prime;

        textHash =
            (base * textHash + text.charCodeAt(i)) % prime;
    }

    for (let i = 0; i <= n - m; i++) {
        if (patternHash === textHash) {
            if (text.substring(i, i + m) === pattern) {
                matches.push(i);
            }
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

// ---------- ROUTE SEARCH ----------

let routes = [];

function findRoute() {
    const start = document.getElementById("startLocation").value;
    const end = document.getElementById("endLocation").value;

    const result = dijkstra(start, end);
    const output = document.getElementById("routeResult");

    if (!result) {
        output.textContent = "No route found between these locations.";
        return;
    }

    output.innerHTML = `
        <h3>Shortest Route Found</h3>
        <p><strong>Route:</strong> ${result.path.join(" → ")}</p>
        <p><strong>Total Distance:</strong> ${result.distance} km</p>
        <p><strong>Estimated Travel Time:</strong> ${result.time} minutes</p>
        <p><strong>Number of Stops:</strong> ${result.stops}</p>
    `;

    routes.push({
        path: result.path.join(" → "),
        distance: result.distance,
        time: result.time,
        stops: result.stops
    });

    renderRoutes();
}

// ---------- SORT ROUTES ----------

function sortRoutes() {
    const method = document.getElementById("sortMethod").value;
    const algorithm = document.getElementById("sortAlgorithm").value;

    const startTime = performance.now();

    const sorted = algorithm === "merge"
        ? mergeSort([...routes], method)
        : quickSort([...routes], method);

    const duration = (performance.now() - startTime).toFixed(4);

    document.getElementById("sortTime").textContent =
        duration + " ms";

    displaySortedRoutes(sorted);
}

function displaySortedRoutes(data) {
    const output = document.getElementById("sortedRoutes");

    output.innerHTML = data.map(route => `
        <div class="route-item">
            <strong>${route.path}</strong>
            <p>Distance: ${route.distance} km</p>
            <p>Time: ${route.time} minutes</p>
            <p>Stops: ${route.stops}</p>
        </div>
    `).join("");
}

function renderRoutes() {
    displaySortedRoutes(routes);
}

// ---------- DESTINATION SEARCH ----------

function searchDestination() {
    const query = document
        .getElementById("destinationSearch")
        .value.trim();

    const method = document.getElementById("searchMethod").value;
    const output = document.getElementById("searchResult");

    if (!query) {
        output.textContent = "Enter a destination to search.";
        return;
    }

    const names = [...graph.keys()];
    const matches = [];

    const startTime = performance.now();

    names.forEach(name => {
        const positions = method === "brute"
            ? bruteForce(name, query)
            : rabinKarp(name, query);

        if (positions.length > 0) {
            matches.push(name);
        }
    });

    const duration = (performance.now() - startTime).toFixed(4);

    output.innerHTML = `
        <p><strong>Matching destinations:</strong></p>
        ${matches.length
            ? matches.map(name => `<p>📍 ${name}</p>`).join("")
            : "<p>No matching destination found.</p>"
        }
        <p><strong>Search time:</strong> ${duration} ms</p>
        <p><strong>Algorithm:</strong> ${
            method === "brute" ? "Brute Force" : "Rabin-Karp"
        }</p>
    `;
}

// ---------- ADD LOCATION ----------

function createLocation() {
    const input = document.getElementById("newLocation");
    const name = input.value.trim();

    if (!name) {
        alert("Enter a location name.");
        return;
    }

    if (graph.has(name)) {
        alert("This location already exists.");
        return;
    }

    addLocation(name);
    input.value = "";
    render();
}

// ---------- ADD ROAD ----------

function createRoad() {
    const from = document.getElementById("roadFrom").value;
    const to = document.getElementById("roadTo").value;
    const distance = document.getElementById("roadDistance").value;

    addRoad(from, to, distance);
}

// ---------- UPDATE LOCATION LISTS ----------

function render() {
    const names = [...graph.keys()];

    const selectors = [
        "startLocation",
        "endLocation",
        "roadFrom",
        "roadTo"
    ];

    selectors.forEach(id => {
        const select = document.getElementById(id);
        if (!select) return;

        const oldValue = select.value;

        select.innerHTML = names.map(name =>
            `<option value="${name}">${name}</option>`
        ).join("");

        if (names.includes(oldValue)) {
            select.value = oldValue;
        }
    });

    const list = document.getElementById("locationList");

    if (list) {
        list.innerHTML = names.map(name => `
            <div class="location-item">
                📍 ${name}
                <small>(${graph.get(name).length} connected roads)</small>
            </div>
        `).join("");
    }

    const count = document.getElementById("locationCount");

    if (count) {
        count.textContent = names.length;
    }

    const roadCount = [...graph.values()]
        .reduce((sum, edges) => sum + edges.length, 0) / 2;

    const roads = document.getElementById("roadCount");

    if (roads) {
        roads.textContent = roadCount;
    }
}

// ---------- INITIALIZE DASHBOARD ----------

document.addEventListener("DOMContentLoaded", () => {
    render();

    const routeButton = document.getElementById("findRouteBtn");
    if (routeButton) routeButton.addEventListener("click", findRoute);

    const locationButton = document.getElementById("addLocationBtn");
    if (locationButton) locationButton.addEventListener("click", createLocation);

    const roadButton = document.getElementById("addRoadBtn");
    if (roadButton) roadButton.addEventListener("click", createRoad);

    const sortButton = document.getElementById("sortRoutesBtn");
    if (sortButton) sortButton.addEventListener("click", sortRoutes);

    const searchButton = document.getElementById("searchBtn");
    if (searchButton) searchButton.addEventListener("click", searchDestination);
});
