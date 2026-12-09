import { afficherPlantes } from "./ui/afficherPlantes.js";
import { chargerPlantes } from './api/plantsApi.js';
import { afficherNombreReferences, affichageStockDisponible, afficherValeurTotalStock, afficherStockFaible } from "./ui/afficherTableauDeBord.js";
import { ajouterPlante, modifierPlante, supprimerPlante } from './modules/plants.js';
import { initialiserMeteo } from './modules/meteo.js';
import { gestionErreur } from "./ui/gestionErreur.js";
import {rechercheFeltrageTri} from './ui/recherchFiltrageTri.js';
// Tableau qui contient toutes les plantes
let toutesLesPlantes = [];

// charge les plantes 

// chargement ...
const chargementPlants = document.getElementById("chargement-plantes")

// msg erreur 
const msgErreur = document.getElementById("message-erreur");

// empty plante
const emptyPlantes = document.getElementById("empty-plantes");


document.getElementById("empty-recherche").classList.add("hidden");
document.getElementById("empty-filtrage").classList.add("hidden");

//btn reessayer plants
const btnReessayerPlantes = document.getElementById("btn-reessayer-plantes");

async function initialPlantes() {
    chargementPlants.classList.remove("hidden");
    chargementPlants.classList.add("flex");

    try {

        // fait time pour afficher le chargement 
        await new Promise(resolve => setTimeout(resolve, 200));

        toutesLesPlantes = await chargerPlantes();
        
        btnReessayerPlantes.classList.add("hidden");

        if (toutesLesPlantes.length === 0) {
            emptyPlantes.classList.remove("hidden");
        } else {
            emptyPlantes.classList.add("hidden");
        }

        msgErreur.classList.add("hidden")

        afficherPlantes(toutesLesPlantes);

        afficherNombreReferences(toutesLesPlantes)

        affichageStockDisponible(toutesLesPlantes)

        afficherValeurTotalStock(toutesLesPlantes)

        afficherStockFaible(toutesLesPlantes)

        initialiserMeteo();

        rechercheFeltrageTri(toutesLesPlantes);

        ajouterPlante(toutesLesPlantes, afficherPlantes);

        modifierPlante(toutesLesPlantes, afficherPlantes)

        supprimerPlante(toutesLesPlantes, afficherPlantes)

    } catch (erreur) {
        console.log(erreur);
        msgErreur.classList.remove("hidden")
        gestionErreur(erreur, msgErreur)
        btnReessayerPlantes.classList.remove("hidden");

    } finally {
        chargementPlants.classList.add("hidden")
        chargementPlants.classList.remove("flex")
    }

}

btnReessayerPlantes.addEventListener("click", function () {
    initialPlantes();
});


initialPlantes();




























//Applique une remise de 20 % à toutes les plantes dans un NOUVEAU tableau


let newArray =[];
function remise(toutesLesPlantes){
    // const carte = document.querySelector(".carte")
    // const prix = document.querySelector(".card-price");

    toutesLesPlantes.forEach(pr =>{
        return pr.price * 0.02
    })
    newArray.push(toutesLesPlantes);
    
}