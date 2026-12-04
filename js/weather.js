const nomvill = document.querySelector('#NomVille')
const btnrecherchv = document.querySelector('#btnrecherchv')
const temperateur = document.querySelector('#temperateur')
const vent = document.querySelector('#vent')
const precipitations = document.querySelector('#precipitations')
const msggerr = document.querySelector('#msggerr')
export async function getville(nomville) {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nomville)}&count=5&language=fr`)
    if (!response.ok) {
        throw new Error("Erreur lors de la récupération des coordonnées de la ville.");
    }
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
        throw new Error("Aucun résultat trouvé pour la ville spécifiée.");
    }
    return data.results[0]
}
export async function meteo(latitude, longitude) {
    let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&daily=precipitation_sum&forecast_days=1&timezone=auto`)
    if (!response.ok) {
        throw new Error("Erreur lors de la récupération de la météo")
    }
    let data = await response.json()
    return {
            ...data.current,
            precipitation: data.daily.precipitation_sum[0]
        }
}
export function event() {
    btnrecherchv.addEventListener('click', async () => {
        btnrecherchv.textContent = "Rechercher..."
        btnrecherchv.classList.add('cursor-loading')
        let ville = nomvill.value.trim()
        if (ville === "") {
            msggerr.textContent = 'entrez le nom de ville'
            temperateur.textContent = `-°C`
            vent.textContent=`- km/h`
            precipitations.textContent=`-- mm`
             btnrecherchv.textContent = "Rechercher"
            return
        }
        try {
            let data = await getville(ville)
            let metio = await meteo(data.latitude, data.longitude) 
            temperateur.textContent = `${metio.temperature_2m} °C`
            vent.textContent=`${metio.wind_speed_10m} Km/h`
            precipitations.textContent=`${metio.precipitation} mm`
            if(metio.precipitation > 0){
                msggerr.textContent ="Il pleut, pensez à protéger vos plantes"
            }else if(metio.temperature_2m >30){
                msggerr.textContent = "Arrosez les plantes tot le matin"
            }else if(metio.wind_speed_10m >30){
                msggerr.textContent = "Protégez vos plantes fragiles du vent"
            }else if(metio.temperature_2m <= 5){
                msggerr.textContent ="Protegez vos plantes sensibles du froid"

            }else{
                msggerr.textContent = "Conditions favorables pour les plantes"
            }
                    btnrecherchv.textContent = "Rechercher"

        } catch(error) {
            msggerr.textContent=error.message
            temperateur.textContent = `-°C`
            vent.textContent=`- km/h`
            precipitations.textContent=`-- mm`
            btnrecherchv.textContent = "Rechercher"
        }finally{
            
            btnrecherchv.classList.remove('cursor-loading')
        }
    })
}