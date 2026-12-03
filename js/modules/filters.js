import { afficherPlantes } from "../ui/afficherPlantes.js";

//filtrage par categorie
const filterCategorie = document.getElementById("filter-categorie");

export function filterParCategorie(toutesLesPlantes){
    filterCategorie.addEventListener("change", function(){
        const categorieRecherche = filterCategorie.value;

        let planteCategorie;

        if (categorieRecherche === "") {
            planteCategorie = toutesLesPlantes;
        } else {
             planteCategorie = toutesLesPlantes.filter(plante => 
                plante.category === categorieRecherche
            );
        }
        afficherPlantes(planteCategorie);

    });
}