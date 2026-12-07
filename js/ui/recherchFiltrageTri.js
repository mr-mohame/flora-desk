import { afficherPlantes } from "../ui/afficherPlantes.js";

const inputRecherche = document.getElementById("recherche-plante");
const filterCategorie = document.getElementById("filter-categorie");
const triPlantes = document.getElementById("tri-plantes");

const emptyRecherche = document.getElementById("empty-recherche");
const emptyFiltrage = document.getElementById("empty-filtrage");
const emptyPlantes = document.getElementById("empty-plantes");
export function rechercheFeltrageTri(toutesLesPlantes){

    function applFitrage(){
        const recherche = inputRecherche.value.trim().toLowerCase();
        const categorie = filterCategorie.value;
        const tri = triPlantes.value;

        //rech et filt
        let planteFiltr = toutesLesPlantes.filter(plante => {
            const rechercheCorre = plante.name.toLowerCase().includes(recherche) || plante.scientificName.toLowerCase().includes(recherche);

            const rechCategorie = categorie === "" || plante.category === categorie;

            return rechercheCorre && rechCategorie;
        });

        // tri 
        if (tri === "nom-asc") {
            planteFiltr.sort((a, b) => a.name.localeCompare(b.name));

        } else if (tri === "nom-desc") {
            planteFiltr.sort((a, b) => b.name.localeCompare(a.name));

        } else if (tri === "prix-asc") {
            planteFiltr.sort((a, b) => a.price - b.price);

        } else if (tri === "prix-desc") {
            planteFiltr.sort((a, b) => b.price - a.price);

        } else if (tri === "quantite-asc") {
            planteFiltr.sort((a, b) => a.quantity - b.quantity);

        } else if (tri === "quantite-desc") {
            planteFiltr.sort((a, b) => b.quantity - a.quantity);
        }

        //gestion detat

        emptyPlantes.classList.add("hidden")
        emptyRecherche.classList.add("hidden");
        emptyFiltrage.classList.add("hidden")

        if(planteFiltr.length === 0){
            if(recherche !== ""){
                emptyRecherche.classList.remove("hidden")
            }else{
                emptyFiltrage.classList.remove("hidden");
            }
        }
        afficherPlantes(planteFiltr);

    }

    inputRecherche.addEventListener("input", applFitrage);
    filterCategorie.addEventListener("change", applFitrage);
    triPlantes.addEventListener("change", applFitrage);


}