import { WEATHER_CODES } from '../../assets/icons.js';
//fonctions utilitaires.

export function obtenirConseilMeteo(donnees) {

    if (donnees.precipitation > 0) {
        return "Des précipitations sont en cours. Vérifiez l'humidité du sol avant d'arroser.";

    } else if (donnees.temperature_2m >= 30) {
        return "Température élevée. Vérifiez régulièrement l'humidité du sol.";

    } else if (donnees.wind_speed_10m >= 30) {
        return "Vent fort. Protégez les plantes fragiles.";

    } else {
        return "Conditions modérées. Vérifiez l'humidité du sol avant d'arroser.";
    }
}


//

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
