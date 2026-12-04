import { afficherPlantes } from "../ui/afficherPlantes.js";

// tri Nom a-z

const triPlantes = document.getElementById("tri-plantes");
export function triParPlante(toutesLesPlantes) {


    triPlantes.addEventListener("change", function () {
        const typeDeTri = triPlantes.value;

        let planteTri;
        if(typeDeTri === ""){
            planteTri = toutesLesPlantes;
        }else if(typeDeTri === "nom-asc"){
            planteTri = [...toutesLesPlantes].sort((a, b)=>{
                return a.name.localeCompare(b.name)
            })

        }else if(typeDeTri === "nom-desc"){
            planteTri = [...toutesLesPlantes].sort((a, b)=>{
                return b.name.localeCompare(a.name)
            })
        }else if(typeDeTri === "prix-asc"){
            planteTri = [...toutesLesPlantes].sort((a, b)=>{
                return a.price - b.price
            })
        }else if(typeDeTri === "prix-desc"){
            planteTri = [...toutesLesPlantes].sort((a, b)=>{
                return b.price - a.price
            })

        }else if(typeDeTri === "quantite-asc"){
            planteTri = [...toutesLesPlantes].sort((a, b)=>{
                return a.quantity - b.quantity
            })
        }else if(typeDeTri === "quantite-desc"){
            planteTri = [...toutesLesPlantes].sort((a, b)=>{
                return b.quantity - a.quantity
            })

        }
        afficherPlantes(planteTri)
    })

}