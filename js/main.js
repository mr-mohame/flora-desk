import { afficherPlantes } from "./ui/afficherPlantes.js";

// recuperer le bouton et le formulaire
const boutonAjouter = document.getElementById("ajouter-plante");
const formulaire = document.getElementById("form-ajout-plante");

// Afficher ou cacher le formulaire
boutonAjouter.addEventListener("click", () => {
    formulaire.classList.toggle("hidden");
});

// recupere les valeur du formulaire
const formu = document.getElementById("form-ajout-plante");

formu.addEventListener("input", function(event){
    event.preventDefault();

    const nom = document.getElementById("nom-plante").value;
    const categorie = document.getElementById("categorie-plante").value;
    const exposition = document.getElementById("exposition-plante").value;
    const quantite = document.getElementById("quantite-plante").value;
    const prix = document.getElementById("prix-plante").value;
    const image = document.getElementById("image-plante").value;
    
    console.log(nom, categorie, exposition, quantite, prix, image);
    
})

// charge les plantes 
// Tableau qui contient toutes les plantes
let toutesLesPlantes = [];
async function chargerPlantes(){
    try{
        const response = await fetch("./data/plants.json");

        if(!response.ok){
            throw new Error("Erreur lors du chargement des plantes");
        }

        const donnees = await response.json();

        // afficher les plantes
        toutesLesPlantes = donnees.plants;
        afficherPlantes(toutesLesPlantes);
    } catch(erreur){
        console.error(erreur);
    }
    
}
chargerPlantes();