export async function loadServices() {
  const container = document.getElementById("services");

  const res = await fetch("../../data/services.json");
  const services = await res.json();

  container.innerHTML = services.map(s => `
    <div class="card">
      <h3>${s.title}</h3>
      <p>${s.description}</p>
    </div>
  `).join("");
}
