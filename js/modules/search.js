import { afficherPlantes } from "../ui/afficherPlantes.js";
//recherche des plantes.

const inputrecherchePlante = document.getElementById("recherche-plante");

export function recherchePlante(toutesLesPlantes){
    inputrecherchePlante.addEventListener("input", function(){
        const inputRecherche = inputrecherchePlante.value.trim().toLowerCase();

       const plantesFiltrees = toutesLesPlantes.filter(plant => 
        plant.name.toLowerCase().includes(inputRecherche) || 
        plant.scientificName.toLowerCase().includes(inputRecherche)
    );
       afficherPlantes(plantesFiltrees);
    })
    
}
