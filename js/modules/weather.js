//gestion de la météo.
import { rechercherVille, obtenirMeteo } from '../api/weatherApi.js'
import { obtenirConseilMeteo, obtenirDescriptionMeteo } from '../utils/helpers.js';
import { gestionErreur } from '../ui/gestionErreur.js';

const formMeteo = document.getElementById("form-meteo");
const inputVille = document.getElementById("input-ville-meteo");
const btnRechercher = document.getElementById("btn-rechercher");
const chargementMeteo = document.getElementById("chargement-meteo");
const erreurMeteo = document.getElementById("erreur-meteo");
const resultatMeteo = document.getElementById("resultat-meteo");
const nomVilleMeteo = document.getElementById("nom-ville-meteo");
const iconeMeteo = document.getElementById("icone-meteo");
const temperatureMeteo = document.getElementById("temperature-meteo");
const descriptionMeteo = document.getElementById("description-meteo");
const ventMeteo = document.getElementById("vent-meteo");
const precipitationsMeteo = document.getElementById("precipitations-meteo");
const conseilMeteo = document.getElementById("conseil-meteo");
const btnReessayer = document.getElementById("btn-reessayer");



// pour enregister la dernier recherch 
let dernierRechercher = "";


export function initialiserMeteo() {
    formMeteo.addEventListener("submit", async function (event) {
        event.preventDefault();

        const ville = inputVille.value.trim();

        // masque le msg erreur
        erreurMeteo.classList.add("hidden");
        // masque le btn reessayer
        btnReessayer.classList.add("hidden");
        resultatMeteo.classList.add("hidden");

        if (ville === "") {
            erreurMeteo.textContent = "saisir une ville"
            erreurMeteo.classList.remove("hidden");
            return;
        }

        // pour enregister la dernier ville 
        dernierRechercher = ville;
        // masque le msg de chargement 
        chargementMeteo.classList.remove("hidden")
        btnRechercher.disabled = true;

        try {
            const data = await rechercherVille(ville);

            if (!data.results || data.results.length === 0) {
                throw new Error("ville introuvable")

            }
            // console.log(data);
            // recupere latitude et longitude
            const villeTrouve = data.results[0];
            // recupere le coordonnee
            const latitude = villeTrouve.latitude;
            const longitude = villeTrouve.longitude;

            // recuprer les donnes de meteo 
            const meteo = await obtenirMeteo(latitude, longitude);

            //recupere les donnee actuelle 
            const donnees = meteo.current;

            nomVilleMeteo.textContent = villeTrouve.name;

            temperatureMeteo.textContent = `${donnees.temperature_2m} °C`;

            ventMeteo.textContent = `${donnees.wind_speed_10m} km/h`;

            precipitationsMeteo.textContent = `${donnees.precipitation} mm`

            // l'icone d'escription 
            const description = obtenirDescriptionMeteo(donnees.weather_code);

            descriptionMeteo.textContent = description.description;
            iconeMeteo.textContent = description.icon;

            // consiel pour les plantes
            conseilMeteo.textContent = obtenirConseilMeteo(donnees);
            resultatMeteo.classList.remove("hidden");
        } catch (error) {
            gestionErreur(error, erreurMeteo)

            if (error instanceof TypeError) {
                btnReessayer.classList.remove("hidden");
            }

        } finally {
            chargementMeteo.classList.add("hidden");

            btnRechercher.disabled = false
        }
    })

    btnReessayer.addEventListener("click", function () {
        inputVille.value = dernierRechercher;
        formMeteo.requestSubmit();
    })
}
