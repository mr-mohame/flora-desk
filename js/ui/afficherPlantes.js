import {afficherPlantesStockFaible} from "../ui/afficherTableauDeBord.js"
//affichage des cartes de plantes.
export function creerCartePlante(plante) {

    //cree la carte 

    const carte = document.createElement("article");
    // console.log("Carte créée :", plante.name);
    carte.className = "carte w-full min-w-0 overflow-hidden rounded-xl bg-white shadow-sm";
    carte.dataset.id = plante.id;

    const badgstock = document.createElement("span");
    const planteTermines= afficherPlantesStockFaible([plante], "termine");
    const planteFaible = afficherPlantesStockFaible([plante], "faible");

    if(planteTermines.length > 0){
        badgstock.textContent = "Stock termine";
        badgstock.className = "rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700";
    }else if(planteFaible.length > 0){
        badgstock.textContent = "Stock faible";
        badgstock.className = "rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700";

    }else{
        badgstock.textContent = "Stock disponible";
        badgstock.className= "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700"
    }

    // img
    const image = document.createElement("img");
    image.src = plante.image;
    image.alt = plante.name;
    image.className = "carte-img block h-48 w-full object-cover"
    image.loading = "lazy"

    // contenu de la carte
    const contenu = document.createElement("div");
    contenu.className = "space-y-4 p-4";

    // nom de la plante
    const nom = document.createElement("h3");
    nom.textContent = plante.name;
    nom.className = "carte-name text-lg font-bold text-[#2D4F3E]";

    // nom scientifique
    const nomScientifique = document.createElement("p");
    nomScientifique.textContent = plante.scientificName;
    nomScientifique.className = "carte-scientificName text-sm italic text-gray-500";

    // categorie
    const categorie = document.createElement("span");
    categorie.textContent = plante.category;
    categorie.className = "carte-category text-sm text-[#84A98C]";


    // informations sur les plante
    const details = document.createElement("div");
    details.className = "details space-y-2 border-t pt-3";

    // exposition
    const exposition = document.createElement("p");
    exposition.className = "carte-exposition flex justify-between text-sm";
    exposition.textContent = "Exposition : " + plante.exposition;

    // arrosage
    const arrosage = document.createElement("p");
    arrosage.className = "carte-arrosage flex justify-between text-sm";
    arrosage.textContent = "Arrosage : " + plante.watering;

    // quantité
    const quantite = document.createElement("p");
    quantite.className = "carte-quantity flex justify-between text-sm font-semibold text-[#2D4F3E]";
    quantite.textContent = "Quantité : " + plante.quantity;

    // prix
    const prix = document.createElement("p");
    prix.className = "card-price flex justify-between text-sm font-semibold text-[#2D4F3E]";
    prix.textContent = "Prix unitaire : " + plante.price + " DH";

    // Ajouter les informations
    details.append(exposition, arrosage, quantite, prix);

    // boutons
    const actions = document.createElement("div");
    actions.className = "actions flex gap-2";

    const boutonModifier = document.createElement("button");
    boutonModifier.type = "button";
    boutonModifier.textContent = "Modifier";
    boutonModifier.className = "btn-modifier flex-1 rounded-lg border border-[#2D4F3E] py-2 text-sm text-[#2D4F3E] hover:bg-gray-300 cursor-pointer";

    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.className = "btn-supprimer flex-1 rounded-lg bg-[#C86D51] py-2 text-sm text-white cursor-pointer";

    actions.append(boutonModifier, boutonSupprimer);

    // assembler la carte
    contenu.append( badgstock, nom, nomScientifique, categorie, details, actions);

    // carte.appendChild(badgstock);
    carte.append(image, contenu);

    return carte;

}

// fonction qui afficher la carte de recette 

export function afficherPlantes(plantes, nouveuxPlante = false) {

    // recuperer le conteneur des carte 
    const liste = document.getElementById("liste-plantes");

    // vider le conteneur avnat ajouter les carte 
    liste.replaceChildren();

    // parcourir le tableau
    plantes.forEach(plante => {
        // cree une carte pour chaque plante
        const carte = creerCartePlante(plante);

        /// ajouter la carte dans le conteneur 
        liste.appendChild(carte);

    });

}