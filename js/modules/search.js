import { afficherPlantes } from "../ui/afficherPlantes.js";
//recherche des plantes.

const inputrecherchePlante = document.getElementById("recherche-plante");
const emptyRecherche = document.getElementById("empty-recherche");

const emptyPlantes = document.getElementById("empty-plantes");

export function recherchePlante(toutesLesPlantes) {
    inputrecherchePlante.addEventListener("input", function () {
        const inputRecherche = inputrecherchePlante.value.trim().toLowerCase();

        emptyPlantes.classList.add("hidden");

        const plantesFiltrees = toutesLesPlantes.filter(plant =>
            plant.name.toLowerCase().includes(inputRecherche) ||
            plant.scientificName.toLowerCase().includes(inputRecherche)
        );
        if (inputRecherche !== "" && plantesFiltrees.length === 0) {
            emptyRecherche.classList.remove("hidden");
        } else {
            emptyRecherche.classList.add("hidden");
        }
        afficherPlantes(plantesFiltrees);
    })

}
