export async function chargerPlantes() {
    try {
        const response = await fetch("./data/plants.json");

        if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

        const donnees = await response.json();

        return donnees.plants;

    
    } catch (erreur) {
        console.error(erreur);
    }

}