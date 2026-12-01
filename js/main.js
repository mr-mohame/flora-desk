import { afficherPlantes} from "./ui/afficherPlantes.js";
import { validerNom, validerCategorie, validerExposition, validerQuantite, validerPrix, validerUrlImg } from "./utils/validation.js";
// Tableau qui contient toutes les plantes
let toutesLesPlantes = [];
// recuperer le bouton et le formulaire
const boutonAjouter = document.getElementById("ajouter-plante");
const formulaire = document.getElementById("form-ajout-plante");

// Afficher ou cacher le formulaire
boutonAjouter.addEventListener("click", () => {
    formulaire.classList.toggle("hidden");

});

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
    // console.log("formulaire env");
    // recuperer les valeurs
    const nom = document.getElementById("nom-plante").value;
    const categorie = document.getElementById("categorie-plante").value;
    const exposition = document.getElementById("exposition-plante").value;
    const quantite = document.getElementById("quantite-plante").value;
    const prix = document.getElementById("prix-plante").value;
    const image = document.getElementById("image-plante").value;

    //teste 
    // console.log("Nom :", validerNom(nom));
    // console.log("Catégorie :", validerCategorie(categorie));
    // console.log("Exposition :", validerExposition(exposition));
    // console.log("Quantité :", validerQuantite(quantite));
    // console.log("Prix :", validerPrix(prix));
    // console.log("Image :", validerUrlImg(image));

    // valider les donnees
    if (!validerNom(nom) || !validerCategorie(categorie) ||
        !validerExposition(exposition) || !validerQuantite(quantite) ||
        !validerPrix(prix) || !validerUrlImg(image)) {
        // console.log("invalides");
        return false
    }

    // ajouter la plante au tablaeux
    const nouveuxPlante = {
        id: Date.now(),
        name: nom,
        scientificName: "",
        category: categorie,
        exposition: exposition,
        watering: "Non renseigne",
        quantity: Number(quantite),
        price: Number(prix),
        image: image
    }

    toutesLesPlantes.push(nouveuxPlante);

    // console.log(toutesLesPlantes);

    // afficher l'actuale plantes
    afficherPlantes(toutesLesPlantes);

    // Vider les champs du formulaire
    formulaire.reset();

})

// charge les plantes 

async function chargerPlantes() {
    try {
        const response = await fetch("./data/plants.json");

        if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

        const donnees = await response.json();

        // afficher les plantes
        toutesLesPlantes = donnees.plants;
        afficherPlantes(toutesLesPlantes);
    } catch (erreur) {
        console.error(erreur);
    }

}
chargerPlantes();