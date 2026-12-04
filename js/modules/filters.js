import { afficherPlantes } from "../ui/afficherPlantes.js";

//filtrage par categorie
const filterCategorie = document.getElementById("filter-categorie");

const emptyFiltrage = document.getElementById("empty-filtrage");

const emptyPlantes = document.getElementById("empty-plantes");
const emptyRecherche = document.getElementById("empty-recherche");

export function filterParCategorie(toutesLesPlantes) {
    filterCategorie.addEventListener("change", function () {
        const categorieRecherche = filterCategorie.value;

        emptyPlantes.classList.add("hidden");
        emptyRecherche.classList.add("hidden")

        let planteCategorie;

        if (categorieRecherche === "") {
            planteCategorie = toutesLesPlantes;
        } else {
            planteCategorie = toutesLesPlantes.filter(plante =>
                plante.category === categorieRecherche
            );
            
        }
        if (planteCategorie.length === 0) {
                emptyFiltrage.classList.remove("hidden");
            } else {
                emptyFiltrage.classList.add("hidden");
            }

        afficherPlantes(planteCategorie);

    });
}