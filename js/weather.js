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
    console.log(data.results[0]);
    return data.results[0]
}
export async function meteo(latitude, longitude) {
    let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`)
    if (!response.ok) {
        throw new Error("Erreur lors de la récupération de la météo")
    }
    let data = await response.json()
    return data.current
}
export function event() {
    btnrecherchv.addEventListener('click', async () => {
        let ville = nomvill.value.trim()
        if (ville === "") {
            btnrecherchv.disabled = true
            msggerr.textContent = 'entrez le nom de ville'
            return
        }
        try {
            let data = await getville(ville)
            let metio = await meteo(data.latitude, data.longitude)
            
            
            temperateur.textContent = `${metio.temperature_2m} °C`
            vent.textContent=`${metio.wind_speed_10m} Km/h`
            precipitations.textContent=`${metio.precipitation} mm`

        } catch(error) {
            msggerr.textContent=error.message
            temperateur.textContent = `-°C`
            vent.textContent=`- km/h`
            precipitations.textContent=`-- mm`
        }finally{
            btnrecherchv.disabled=false
        }
    })
}