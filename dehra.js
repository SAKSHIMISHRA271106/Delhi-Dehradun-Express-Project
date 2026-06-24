const expresswayPoints = [
    "Delhi",
    "Akshardham",
    "Baghpat",
    "Baraut",
    "Shamli",
    "Saharanpur",
    "Mohand",
    "Daat Kali Tunnel",
    "Dehradun"
];

const SourceSelect = document.getElementById("source");
const DestinationSelect = document.getElementById("destination");

expresswayPoints.forEach(point => {
    SourceSelect.innerHTML += `
        <option value="${point}">${point}</option>
    `;

    DestinationSelect.innerHTML += `
        <option value="${point}">${point}</option>
    `;
});

function findRoute() {

    let source = SourceSelect.value;
    let destination = DestinationSelect.value;

    if (source === "" || destination === "") {
        alert("Please select both locations");
        return;
    }

    if (source === destination) {
        alert("Source and Destination cannot be same");
        return;
    }

    let sourceIndex = expresswayPoints.indexOf(source);
    let destinationIndex = expresswayPoints.indexOf(destination);

    let route = [];

    if (sourceIndex < destinationIndex) {
        for (let i = sourceIndex; i <= destinationIndex; i++) {
            route.push(expresswayPoints[i]);
        }
    } else {
        for (let i = sourceIndex; i >= destinationIndex; i--) {
            route.push(expresswayPoints[i]);
        }
    }

    let totalStops = route.length - 1;

    // Approximate distance calculation
    let distance = totalStops * 26; // average km between points

    // Approximate travel time
    let travelTime = Math.round(distance / 80 * 60);

    // Toll estimate
    let toll = Math.round(distance * 1.5);

    displayResult(route, totalStops, distance, travelTime, toll);
}

function displayResult(route, stops, distance, time, toll) {

    let html = `
    <div class="result-box">
        <h1>Delhi-Dehradun Expressway</h1>

        <div class="info">
            <b>Total Distance :</b> ${distance} km
        </div>

        <div class="info">
            <b>Estimated Time :</b> ${time} Minutes
        </div>

        <div class="info">
            <b>Total Stops :</b> ${stops}
        </div>

        <div class="info">
            <b>Estimated Toll :</b> ₹${toll}
        </div>

        <div class="route">
            <h3>Route Details</h3>
    `;

    route.forEach((point, index) => {
        html += `
        <div class="stations">
            🚗 ${point}
        </div>
        `;

        if (index !== route.length - 1) {
            html += `
            <div class="arrow">
                ⬇️
            </div>
            `;
        }
    });

    html += `
        </div>
    </div>
    `;

    document.getElementById("output").innerHTML = html;
}