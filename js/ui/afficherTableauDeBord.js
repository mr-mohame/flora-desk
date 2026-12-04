//affichage des statistiques.
//calcul des statistiques.


export function afficherNombreReferences(toutesLesPlantes) {

    const totalPlantes = document.getElementById("total-plantes")
    totalPlantes.textContent = toutesLesPlantes.reduce((acc, plante) => {
        return acc + 1
    }, 0)
}

// calcul le stock disponible

export function affichageStockDisponible(toutesLesPlantes) {
    let stockDisponible = document.getElementById("stock-disponible");

    stockDisponible.textContent = toutesLesPlantes.reduce((acc, plante) => {
        return acc + plante.quantity

    }, 0);
}

// calcule la valeur de stock total 

export function afficherValeurTotalStock(toutesLesPlantes) {
    let valeurstock = document.getElementById("valeur-stock");
    valeurstock.textContent = toutesLesPlantes.reduce((pro, plante) => {
        return pro + (plante.quantity * plante.price)
    }, 0)+ " DH"
}

// calcule le stock faible
export function afficherStockFaible(toutesLesPlantes){
    let stockFailbe = document.getElementById("stock-faible");
    stockFailbe.textContent = toutesLesPlantes.reduce((acc, plante) =>{
        if(plante.quantity > 0 && plante.quantity <= 5 ){
            return acc + 1;
        }
         return acc;
    },0)
}

export function afficherPlantesStockFaible(toutesLesPlantes, statut){
    return toutesLesPlantes.filter(plante => {
        if (statut === "termine") {
            return plante.quantity === 0;
        }

        if(statut === "faible"){
            return plante.quantity > 0 && plante.quantity <= 5; 
        }

        if(statut === "disponible"){
            return plante.quantity > 5;
        }
        return false;
    })

}