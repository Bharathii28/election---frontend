const API = "http://localhost:5000/elections";

// Load Data
function loadData() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      let output = "";

      data.forEach(item => {
        output += `
          <div class="card">
            <h3>${item.area}</h3>
            <p>Turnout: ${item.turnout}%</p>
          </div>
        `;
      });

      document.getElementById("data").innerHTML = output;
    })
    .catch(() => {
      document.getElementById("data").innerHTML =
        "<p>⚠️ Backend not connected yet</p>";
    });
}

// Add Data
function addData() {
  const area = document.getElementById("area").value;
  const turnout = document.getElementById("turnout").value;

  fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      area: area,
      turnout: turnout,
      candidates: []
    })
  })
  .then(() => {
    alert("✅ Data Added!");
    loadData();
  })
  .catch(() => {
    alert("⚠️ Backend not connected yet");
  });
}