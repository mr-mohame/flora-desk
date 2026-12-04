//messages de succès et d'erreur.

export function gestionErreur(erreur, msgErreur) {
    let message = "";
    if (erreur instanceof TypeError) {
        message = "impossible de contacter le serveur";
    } else if (erreur.status === 404) {
        message = "fichier des plantes introuvable";
    } else if (erreur.status === 500) {
        message = "erreur interne du serveur";
    } else if (erreur instanceof SyntaxError) {
        message = "le fichier JSON est invalide";
    } else if (erreur.message === "ville introuvable") {
        message = "Ville introuvable. Vérifiez le nom.";
    } else {
        message = "une erreur inattendue est survenue";
    }

    // Afficher le message d'erreur
    const texte = msgErreur.querySelector("#texte-erreur-plantes");
    
    // affiche msg d'erreur
    if (texte) {
        texte.textContent = message;
    } else {
        msgErreur.textContent = message;
    }

    // Afficher la zone d'erreur
    msgErreur.classList.remove("hidden");

}