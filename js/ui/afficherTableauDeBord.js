//affichage des statistiques.
//calcul des statistiques.
export function afficherNombreReferences(toutesLesPlantes){
    
    const totalPlantes = document.getElementById("total-plantes")
    totalPlantes.textContent = toutesLesPlantes.length
}