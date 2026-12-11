// URL de la API (limit=100 para traer todos los personajes en una sola petición)
const API_URL = "https://dragonball-api.com/api/characters?limit=100";

// Referencias a elementos del HTML
const contenedor = document.getElementById("contenedor");
const cargando = document.getElementById("cargando");
const error = document.getElementById("error");
const total = document.getElementById("total");

// Función que consume la API con fetch() usando el método GET
async function obtenerPersonajes() {
  try {
    const respuesta = await fetch(API_URL, { method: "GET" });

    if (!respuesta.ok) {
      throw new Error("Error HTTP: " + respuesta.status);
    }

    const datos = await respuesta.json();

    // La API devuelve { items: [...], meta: {...}, links: {...} }
    const personajes = datos.items;

    total.textContent = personajes.length;
    mostrarPersonajes(personajes);
  } catch (e) {
    error.textContent = "No se pudieron cargar los personajes. " + e.message;
    error.classList.remove("d-none");
  } finally {
    cargando.classList.add("d-none");
  }
}

// Función que crea una tarjeta por cada personaje
function mostrarPersonajes(personajes) {
  contenedor.innerHTML = "";

  personajes.forEach((p) => {
    const columna = document.createElement("div");
    columna.className = "col";

    columna.innerHTML = `
      <div class="card card-personaje">
        <div class="img-contenedor">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="card-body">
          <h5 class="nombre">${p.name}</h5>
          <p class="dato-amarillo mb-3">${p.race} - ${p.gender}</p>

          <p class="etiqueta">Ki Base:</p>
          <p class="dato-amarillo mb-2">${p.ki}</p>

          <p class="etiqueta">Ki Total:</p>
          <p class="dato-amarillo mb-2">${p.maxKi}</p>

          <p class="etiqueta">Afiliación:</p>
          <p class="dato-amarillo mb-0">${p.affiliation}</p>
        </div>
      </div>
    `;

    contenedor.appendChild(columna);
  });
}

// Se ejecuta al cargar la página
obtenerPersonajes();
