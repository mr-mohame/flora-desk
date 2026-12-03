
export async function rechercherVille(ville){
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=10&language=fr&format=json&countryCode=MA`;

    const response = await fetch(url);

    if(!response.ok){
        throw new Error("erreur API");

    }
    const data = await response.json();

    console.log(data);
    return data;
    
}

export async function obtenirMeteo(latitude, longitude){
    const URL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation&timezone=auto`;

    try{
        const response = await fetch(URL);

        if(!response.ok){
            const erreur = new Error("erreur API meteo");
            erreur.status = response.status;
            throw erreur

        }
        const data = await response.json();
        return data;
    }catch (error){
        console.log("Erreur : ", error);
        throw error;
        

    }
    
}

