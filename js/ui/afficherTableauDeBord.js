//affichage des statistiques.
//calcul des statistiques.
export function afficherNombreReferences(toutesLesPlantes){
    
    const totalPlantes = document.getElementById("total-plantes")
    totalPlantes.textContent = toutesLesPlantes.length
}

// calcul le stock disponible

export function affichageStockDisponible(toutesLesPlantes){
    let stockDisponible = document.getElementById("stock-disponible");

    stockDisponible.textContent = toutesLesPlantes.reduce((acc, plante) =>{
        return acc + plante.quantity

    },0);
}

// calcule la valeur de stock total 

export function afficherValeurTotalStock(toutesLesPlantes){
    let valeurstock = document.getElementById("valeur-stock");
    valeurstock.textContent = toutesLesPlantes.reduce((pro, plante)=>{
        return pro + (plante.quantity * plante.price)
    },0)
}