import { afficherPlantes } from "./ui/afficherPlantes.js";
import { chargerPlantes } from './api/plantsApi.js';
import { afficherNombreReferences, affichageStockDisponible, afficherValeurTotalStock, afficherStockFaible } from "./ui/afficherTableauDeBord.js";
import {ajouterPlante, modifierPlante, supprimerPlante} from './modules/plants.js';
import {initialiserMeteo} from '../js/modules/weather.js';
import { recherchePlante } from './modules/search.js'
import { filterParCategorie } from './modules/filters.js'
import { triParPlante } from './modules/tri.js'
// Tableau qui contient toutes les plantes
let toutesLesPlantes = [];
// charge les plantes 

async function initialPlantes(){
    try{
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
    }catch(erreur){
        console.log(erreur);
        
    }
    
}


initialPlantes();