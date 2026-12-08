import { WEATHER_CODES } from '../../assets/icons.js';
//fonctions pour obtenir les conseil  meteo.

export function obtenirConseilMeteo(donnees) {

    if (donnees.precipitation > 0) {
        return "il pleut. verifiez le sol avant d'arroser.";

    } else if (donnees.temperature_2m >= 30) {
        return "il fait chaud. verifiez si les plantes ont besoin d'eau.";

    } else if (donnees.wind_speed_10m >= 30) {
        return "il y a beaucoup de vent faites attention aux plantes.";

    } else {
        return "le temps est normal verifiez le sol avant d'arroser.";
    }
}


// description meteo 

export function obtenirDescriptionMeteo(codeMeteo) {

    const code = WEATHER_CODES[codeMeteo];

    if (code) {
        return {
            description: code.description,
            icon: code.icon
        };
    }

    return {
        description: "Conditions météo inconnues",
        icon: "🌤️"
    };
}
