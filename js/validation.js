import { afficherplanet } from "./inventory.js"
const btnsave = document.querySelector('#save-planet')
const form = document.querySelector('#form')
const name = document.querySelector('#nom')
const scientifique = document.querySelector('#scientifique')
const catigory = document.querySelector('#catigory')
const exposition = document.querySelector('#exposition')
const quantity = document.querySelector('#quantite')
const prix = document.querySelector('#prix')
const image = document.querySelector('#image')
const modal = document.querySelector('#modal')

export function validation(plantes) {
    form.addEventListener('submit', (e) => {
        const nom = name.value.trim()
        const scientifiqu = scientifique.value.trim()
        const quantite = quantity.value.trim()
        const catigori = catigory.value.trim()
        const expo = exposition.value.trim()
        const price = prix.value.trim()
        const imag = image.value.trim()
        e.preventDefault()
        if (!nom || !scientifiqu || !catigori || !quantite || !price || !expo) {
            alert("Veuillez remplir tous les champs obligatoires")
            return
        }
        console.log(nom, scientifiqu, quantite, catigori, expo, price)
        if (!/^[A-Za-zÀ-ÿ' -]{2,20}$/.test(nom)) {
            alert('"Nom invalide')
            return
        }
        if (!/^[A-Za-zÀ-ÿ' -]{2,60}$/.test(scientifiqu)) {
            alert("scientifique invalide")
            return
        }
        if (!/^[A-Za-zÀ-ÿ' -]{2,20}$/.test(expo)) {
            alert('exposition invalide')
            return
        }
        if (!/^(0|[1-9]\d{0,3})$/.test(quantite)) {
            alert('quantité invalide')
            return
        }
        if (!/^[1-9]{1,6}(.\d{1,2})?$/.test(price)) {
            alert('prix invalide')
            return
        }
        
        let plant = {
            id: "plat-" + Date.now(),
            name: nom,
            scientificName: scientifiqu,
            category: catigori,
            exposition: expo,
            watering: "Non renseigne",
            quantity: Number(quantite),
            price: Number(price),
            image: imag
        }
        ajouterplantes(plantes,plant)
        form.reset()
        modal.classList.add('hidden')
        alert("le planet ajouter avec succes")


    })
    
     





}
export function ajouterplantes(plantes,planet){
    plantes.push(planet)
    afficherplanet(plantes)

}

