import { validerNom, validerCategorie, validerExposition, validerQuantite, validerPrix, validerUrlImg } from "../utils/validation.js";
import { afficherNombreReferences, affichageStockDisponible, afficherValeurTotalStock, afficherStockFaible } from "../ui/afficherTableauDeBord.js"

//============ ajout ==============================================================================
export function ajouterPlante(toutesLesPlantes, afficherPlantes) {
    // logique d'ajout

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

        // ========valider les donnees===============================
        // valider de nom
        const erreurNom = document.getElementById("erreur-nom");
        if (!validerNom(nom)) {
            erreurNom.textContent = "Le nom doit contenir entre 3 et 60 caractères.";
            erreurNom.classList.remove("hidden");
            return;
        }
        erreurNom.classList.add("hidden");
        // valider de categorie
        const erreurCategorie = document.getElementById("erreur-categorie")
        if (!validerCategorie(categorie)) {
            erreurCategorie.textContent = "Choisie un categorie";
            erreurCategorie.classList.remove("hidden");
            return;
        }
        erreurCategorie.classList.add("hidden");
        // valider de exposition
        const erreurExposition = document.getElementById("erreur-exposition")
        if (!validerExposition(exposition)) {
            erreurExposition.textContent = "Choisie un exposition";
            erreurExposition.classList.remove("hidden");
            return;
        }
        erreurExposition.classList.add("hidden");
        // valider de quantite
        const erreurQuantite = document.getElementById("erreur-quantite")
        if (!validerQuantite(quantite)) {
            erreurQuantite.textContent = "Enter la quantite";
            erreurQuantite.classList.remove("hidden");
            return;
        }
        erreurQuantite.classList.add("hidden");
        // valider de prix
        const erreurPrix = document.getElementById("erreur-prix")
        if (!validerPrix(prix)) {
            erreurPrix.textContent = "Enter le prix";
            erreurPrix.classList.remove("hidden");
            return;
        }
        erreurPrix.classList.add("hidden");
        // valider de prix
        const erreurImage = document.getElementById("erreur-image")
        if (!validerUrlImg(image)) {
            erreurImage.textContent = "ajouter image";
            erreurImage.classList.remove("hidden");
            return;
        }
        erreurImage.classList.add("hidden");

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

        toutesLesPlantes.unshift(nouveuxPlante);
        // console.log(toutesLesPlantes);

        afficherNombreReferences(toutesLesPlantes)

        affichageStockDisponible(toutesLesPlantes);

        afficherValeurTotalStock(toutesLesPlantes)

        afficherStockFaible(toutesLesPlantes)

        // afficher l'actuale plantes
        afficherPlantes(toutesLesPlantes, true);

        // Vider les champs du formulaire
        formulaire.reset();

    })
}
//============ modification ==============================================================================

export function modifierPlante(toutesLesPlantes, afficherPlantes) {

    // logique de modification
    const liste = document.getElementById("liste-plantes");

    const formulaireModification = document.getElementById("form-modification");

    const annulerModification = document.getElementById("annuler-modification")

    const enregistrerModification = document.getElementById("enregistrer-modification")

    // preremplaire le formulaire
    const sectionModification = document.getElementById("section-modification");
    const quantiteFrom = document.getElementById("modification-quantite")
    const prixForm = document.getElementById("modification-prix")
    const categorieForm = document.getElementById("modification-categorie")

    // Stocker la plante a modifier
    let planteModification = null;

    // console.log(formulaireModification);


    liste.addEventListener("click", function (event) {
        const btn = event.target.closest("button");
        // console.log(btn);

        // verifie le btn 
        if (!btn || btn.textContent !== "Modifier") {
            return;
        }
        const carte = btn.closest("article");
        const id = carte.dataset.id;

        const plante = toutesLesPlantes.find(
            plante => String(plante.id) === id
        );
        if (!plante) {
            console.log(("plante introuvable"));
            return;

        }
        planteModification = plante;
        // console.log(planteModification)
        sectionModification.classList.remove("hidden");


        quantiteFrom.value = planteModification.quantity;
        prixForm.value = planteModification.price;
        categorieForm.value = planteModification.category;


    })



    // la btn annuler sur la formulaire preremplire
    annulerModification.addEventListener("click", function () {
        sectionModification.classList.add("hidden")
    })



    formulaireModification.addEventListener("submit", function (event) {
        event.preventDefault();
        // console.log("Submit modification fonctionne !");

        // valider formulaire
        const erreurQuantiteModification = document.getElementById("erreur-modification-quantite");
        if (!validerQuantite(quantiteFrom.value)) {
            erreurQuantiteModification.textContent = "saisir une quantité valide";
            erreurQuantiteModification.classList.remove("hidden");
            return;
        }
        erreurQuantiteModification.classList.add("hidden");

        const erreurModificationPrix = document.getElementById("erreur-modification-prix");
        if (!validerPrix(prixForm.value)) {
            erreurModificationPrix.textContent = "saisir un prix valide"
            erreurModificationPrix.classList.remove("hidden")
            return;
        }
        erreurModificationPrix.classList.add("hidden");

        const erreurModificationCategorie = document.getElementById("erreur-modification-categorie");
        if (!validerCategorie(categorieForm.value)) {
            erreurModificationCategorie.textContent = "choise une categorie valide"
            erreurModificationCategorie.classList.remove("hidden")
            return;
        }
        erreurModificationCategorie.classList.add("hidden");

        planteModification.quantity = Number(quantiteFrom.value);
        planteModification.price = Number(prixForm.value);
        planteModification.category = categorieForm.value;


        afficherPlantes(toutesLesPlantes);

        affichageStockDisponible(toutesLesPlantes);

        afficherValeurTotalStock(toutesLesPlantes)

        afficherStockFaible(toutesLesPlantes)

        formulaireModification.reset();

        formulaireModification.parentElement.classList.add("hidden")
    })
}

//============ suppression ==============================================================================

export function supprimerPlante(toutesLesPlantes, afficherPlantes) {
    // logique de suppression
    const liste = document.getElementById("liste-plantes");
    const popup = document.getElementById("popup-supprimer");
    const annuler = document.getElementById("annuler-suppression");
    const confirmer = document.getElementById("confirmer-suppression");

    let planteASupprimer = null;
    liste.addEventListener("click", function (event) {
        const btn = event.target.closest("button")
        if (!btn || btn.textContent !== "Supprimer") {
            return;
        }
        const carte = btn.closest("article");
        if (!carte) return;

        const id = carte.dataset.id

        // console.log(carte, id);
        const plante = toutesLesPlantes.find(
            plante => String(plante.id) === id
        );
        if (!plante) {
            console.log("plante introuvable");
            return;
        }

        // console.log(plante);

        planteASupprimer = plante
        // console.log(`ok : ${planteASupprimer}`)

        popup.classList.remove("hidden")
        popup.classList.add("flex")
    })

    // btn annuler sur le popup de confirmer
    annuler.addEventListener("click", function () {
        popup.classList.add("hidden")
    })

    // btn de confirmation de supprission 
    confirmer.addEventListener("click", function () {
        toutesLesPlantes = toutesLesPlantes.filter(
            plante => plante.id !== planteASupprimer.id
        )
        afficherPlantes(toutesLesPlantes);

        afficherNombreReferences(toutesLesPlantes)

        affichageStockDisponible(toutesLesPlantes);

        afficherValeurTotalStock(toutesLesPlantes)

        afficherStockFaible(toutesLesPlantes)

        popup.classList.add("hidden");

        // Vide la plante selectionnee
        planteASupprimer = null;

    })


}