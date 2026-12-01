/*
  COSC 219 — Lab 9 · main.js
  The only file that touches the page.
*/

 import {TRAIL_IDS} from "./api.js";
 import {loadSome, uiState} from "./app.js";


/* Collect the four state panels by id. */
const panels = {
  loading: document.getElementById("#state-loading"),
  loaded:  document.getElementById("#state-loaded"),
  empty:   document.getElementById("#state-empty"),
  error:   document.getElementById("#state-error"),
};
const errorMsg = document.querySelector("#state-message");

/* show(state) — toggle d-none so exactly ONE panel is visible.

   Bootstrap's d-none is display:none, so this needs no CSS of your own:
     el.classList.toggle("d-none", name !== state);
*/
function show(state) {
  for(const [name, el] of Object.entries(panels)) {
    el.classList.toggle("d-none", name !== state);
  }
}

/* card(trail) — one column holding a .card.

   You may build the card's shell with a template string, because it
   contains no data. The trail's name and description go in AFTERWARDS
   with textContent. Lab 7's rule has not changed. */
function card(trail) {
  const col = document.createElement("div");
  col.className = "col";

  const html = `
    <div class="card h-100">
      <img class="card-img-top" src="images/${trail.id}.jpg" alt="">
      <div class="card-body">
        <h5 class="card-title"></h5>
        <p class="card-text"></p>
      </div>
    </div>
  `;
  col.innerHTML = html;

  const card = col.querySelector(".card");
  card.querySelector(".card-title").textContent = trail.name;
  card.querySelector(".card-text").textContent = `${trail.km} km, ${trail.rating}`;

  return col;
}

/* load() — the sequence:

     1. show the loading state
     2. await the data
     3. work out the state with uiState, fill the grid if it is "loaded"
     4. show that state
     5. if anything throws, put the message in the error panel and show it
*/
async function load() {
  try {
    show("loading");
    const result = await loadSome(TRAIL_IDS);
    const state = uiState(result);
    if (state === "loaded") {
      const grid = document.querySelector("#state-loaded .row");
      grid.replaceChildren(...result.loaded.map(card));
    }
    show(state);
  } catch(e) {
    errorMsg.textContent = e.message;
    show("error");
  }
}

/* Wire the Load button, then call load() once so the page is not blank. */
document.querySelector("#btn-load").addEventListener("click", load);
load();