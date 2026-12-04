import { afficherPlantes } from "./ui/afficherPlantes.js";
import { chargerPlantes } from './api/plantsApi.js';
import { afficherNombreReferences, affichageStockDisponible, afficherValeurTotalStock, afficherStockFaible } from "./ui/afficherTableauDeBord.js";
import { ajouterPlante, modifierPlante, supprimerPlante } from './modules/plants.js';
import { initialiserMeteo } from '../js/modules/weather.js';
import { recherchePlante } from './modules/search.js'
import { filterParCategorie } from './modules/filters.js'
import { triParPlante } from './modules/tri.js'
// Tableau qui contient toutes les plantes
let toutesLesPlantes = [];
// charge les plantes 

// chargement ...
const chargementPlants = document.getElementById("chargement-plantes")

async function initialPlantes() {
    chargementPlants.classList.remove("hidden");
        chargementPlants.classList.add("flex");
    try {
        
        // fait time pour afficher le chargement 
        await new Promise(resolve => setTimeout(resolve, 200));

        toutesLesPlantes = await chargerPlantes();

        afficherPlantes(toutesLesPlantes);

        afficherNombreReferences(toutesLesPlantes)

        affichageStockDisponible(toutesLesPlantes)

        afficherValeurTotalStock(toutesLesPlantes)

        afficherStockFaible(toutesLesPlantes)

        initialiserMeteo();

        recherchePlante(toutesLesPlantes)

        filterParCategorie(toutesLesPlantes)

        triParPlante(toutesLesPlantes)

        ajouterPlante(toutesLesPlantes, afficherPlantes);

        modifierPlante(toutesLesPlantes, afficherPlantes)

        supprimerPlante(toutesLesPlantes, afficherPlantes)
    } catch (erreur) {
        console.log(erreur);

    }finally {
        chargementPlants.classList.add("hidden")
        chargementPlants.classList.remove("flex")
    }

}


initialPlantes();