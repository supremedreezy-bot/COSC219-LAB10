import { withState } from "./api.js";

const panels = {
    loading: document.querySelector("#state-loading"),
    loaded: document.querySelector("#state-loaded"),
    empty: document.querySelector("#state-empty"),
    error: document.querySelector("#state-error")
};

const errorMessage = document.querySelector("#error-message");
const loadButton = document.querySelector("#load");
const search = document.querySelector("#search");
const rating = document.querySelector("#rating");

const url = new URLSearchParams(window.location.search)
    .get("test") ?? "data/trails.json";

function show(state) {
    for (const key in panels) {
        panels[key].classList.toggle("d-none", key !== state);
    }
}

function card(trail) {
    const col = document.createElement("div");
    col.className = "col";

    const cardElement = document.createElement("div");
    cardElement.className = "card h-100 shadow-sm";

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h5");
    title.className = "card-title";
    title.textContent = trail.name;

    const description = document.createElement("p");
    description.className = "card-text";

    description.textContent =
        `${trail.km} km · ${trail.rating} · ${trail.gain} m elevation gain`;

    body.append(title, description);
    cardElement.append(body);
    col.append(cardElement);

    return col;
}

async function load(url) {
    return withState(url, {
        onLoading: () => {
            show("loading");
        },

        onLoaded: (trails) => {
            const query = search.value.trim().toLowerCase();
            const selectedRating = rating.value;

            const filtered = trails.filter(trail => {
                const matchesName =
                    trail.name.toLowerCase().includes(query);

                const matchesRating =
                    selectedRating === "all" ||
                    trail.rating === selectedRating;

                return matchesName && matchesRating;
            });

            panels.loaded.replaceChildren();

            if (filtered.length === 0) {
                show("empty");
                return;
            }

            for (const trail of filtered) {
                panels.loaded.append(card(trail));
            }

            show("loaded");
        },

        onEmpty: () => {
            show("empty");
        },

        onError: (message) => {
            errorMessage.textContent = message;
            show("error");
        }
    });
}

loadButton.addEventListener("click", () => {
    load(url);
});

load(url);