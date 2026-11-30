import { afficherPlantes } from "./ui/afficherPlantes.js";
// charge les plantes 

async function chargerPlantes(){
    try{
        const response = await fetch("./data/plants.json");

        if(!response.ok){
            throw new Error("Erreur lors du chargement des plantes");
        }

        const donnees = await response.json();

        // afficher les plantes
        afficherPlantes(donnees.plants);
    } catch(erreur){
        console.error(erreur);
    }
    
}
chargerPlantes();