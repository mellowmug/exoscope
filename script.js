let selectedPlanets = [];

async function searchPlanet() {
  const name = document.getElementById("searchInput").value;
  const resultDiv = document.getElementById("result");

  try {
    const response = await fetch("/api/planet", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    const data = await response.json();

    resultDiv.innerHTML += `
      <div class="card">
        <input type="checkbox" onclick='toggleSelect(${JSON.stringify(data)})'>
        <h3>${data.name}</h3>
        <p>Size: ${data.size}</p>
        <p>Temperature: ${data.temp}</p>
        <p>Distance: ${data.distance}</p>
        <button onclick='savePlanet(${JSON.stringify(data)})'>Save</button>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = "<p>Error fetching data</p>";
  }
}

function toggleSelect(planet) {
  const exists = selectedPlanets.find(p => p.name === planet.name);

  if (exists) {
    selectedPlanets = selectedPlanets.filter(p => p.name !== planet.name);
  } else {
    selectedPlanets.push(planet);
  }
}

function comparePlanets() {
  const comparisonDiv = document.getElementById("comparison");

  if (selectedPlanets.length < 2) {
    comparisonDiv.innerHTML = "<p>Select at least 2 planets to compare.</p>";
    return;
  }

  let html = `<div class="comparison-grid">`;

  selectedPlanets.forEach(p => {
    html += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>Size: ${p.size}</p>
        <p>Temp: ${p.temp}</p>
        <p>Distance: ${p.distance}</p>
      </div>
    `;
  });

  html += `</div>`;
  comparisonDiv.innerHTML = html;
}

function savePlanet(planet) {
  let saved = JSON.parse(localStorage.getItem("planets")) || [];

  if (!saved.find(p => p.name === planet.name)) {
    saved.push(planet);
    localStorage.setItem("planets", JSON.stringify(saved));
    alert("Planet saved!");
  }
}

function loadSaved() {
  const savedList = document.getElementById("savedList");
  if (!savedList) return;

  const saved = JSON.parse(localStorage.getItem("planets")) || [];

  if (saved.length === 0) {
    savedList.innerHTML = "<p>No saved planets.</p>";
    return;
  }

  saved.forEach(p => {
    savedList.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>Size: ${p.size}</p>
        <p>Temp: ${p.temp}</p>
        <p>Distance: ${p.distance}</p>
      </div>
    `;
  });
}

loadSaved();