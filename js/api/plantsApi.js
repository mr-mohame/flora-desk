export async function chargerPlantes() {
    try {
        const response = await fetch("./data/plants.json");

        if (!response.ok) {
            const erreur = new Error("Erreur lors du chargement des plantes");
            erreur.status = response.status;
            throw erreur;
        }

        const donnees = await response.json();

        return donnees.plants;


    } catch (erreur) {
        throw erreur;
    }

}