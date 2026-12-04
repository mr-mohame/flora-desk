//validation des formulaires.
// validation nom 
export function validerNom(nom) {
    const nomValid = nom.trim();
    const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    if (nomValid === "" || !regex.test(nomValid)) {
        return false;
    } else {
        return true
    }
}

// validation de categorie
export function validerCategorie(categorie) {
    if (categorie === "interieur" || categorie === "aromatique" || categorie === "arbre-fruitier" || categorie === "succulente") {
        return true;
    } else {
        return false;
    }
}

// validation de Exposition 
export function validerExposition(exposition) {
    if (exposition === "Soleil" || exposition === "Mi-ombre" || exposition === "Ombre") {
        return true;
    } else {
        return false;
    }
}

// validation de Quantité
export function validerQuantite(quantite) {
    const quantiteValid = quantite.trim();
    const regex = /^\d+$/;

    if (quantiteValid === "" || !regex.test(quantiteValid)) {
        return false;
    }

    return true;
}

// validation de Prix unitaire (DH)
export function validerPrix(prix) {
    const prixValid = Number(prix);
    if (prix.trim() === "" || !Number.isFinite(prixValid) || prixValid < 0) {
        return false;
    } else {
        return true;
    }
}

// validation de url img 
export function validerUrlImg(image) {
    const imageValid = image.trim();
    if (imageValid === "") {
        return true;
    }

    try {
        const url = new URL(imageValid);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false
    }
}