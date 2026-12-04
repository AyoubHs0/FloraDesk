import { getdata } from "./kpi.js";
const name = document.querySelector('#nom')
const scientifique = document.querySelector('#scientifique')
const catigor = document.querySelector('#catigory')
const exposition = document.querySelector('#exposition')
const quantity = document.querySelector('#quantite')
const prix = document.querySelector('#prix')
const image = document.querySelector('#image')
const modal = document.querySelector('#modal')
const btnsave = document.querySelector('#save-plant')
const textmodifie = document.querySelector('#text-form')
let plantsContainer = document.querySelector('#plants-container')
export function afficherplanet(data) {
    plantsContainer.innerHTML=""
   
   data.forEach(element => {
    
        let div = document.createElement('div')
        div.className = "p-2 bg-green-50 flex flex-col justify-center items-center rounded-lg"
        div.innerHTML = `
    <img class="object-cover w-full h-40 rounded-lg" src="${element.image}" >
    <p class="text-xl">${element.name}</p>
    <p class ="text-gray-500">${element.scientificName}</p>
    <p class = "text-2xl">${element.price} DH</p>
    `
        if(element.quantity < 1){
           let p = document.createElement('p')
            p.textContent = `Stock : ${element.quantity} Stock Instifuson`
            p.classList.add('text-red-600')
            div.appendChild(p)
        }
        if (element.quantity <= 5 && element.quantity >= 1) {
            let p = document.createElement('p')
            p.textContent = `Stock : ${element.quantity} Stock critique`
            p.classList.add('text-red-600')
            div.appendChild(p)
            
        }  else if(element.quantity > 5 ) {
            let p = document.createElement('p')
            p.textContent = ` Stock : ${element.quantity}`
            p.classList.add('text-green-600')
            div.appendChild(p)
          

        }
        let icons = document.createElement('div')
        icons.className = "flex justify-between p-2 w-full"
        icons.innerHTML = `
        <img data-name="modifie" src="img/pencil.png" class="w-8 h-8 object-cover cursor-pointer">
        <img data-name="delete" src="img/delete.png" class="w-8 h-8 object-cover cursor-pointer">
        `
        div.appendChild(icons)
        plantsContainer.appendChild(div)
        icons.addEventListener('click',function(e){
            let ee = e.target
            if(ee.dataset.name==="modifie"){
                modifier(element,data)
                 
            }else if(ee.dataset.name==="delete"){
                const confirme = confirm("Voulez-vous vraiment supprimer cette plante ?")
                if(confirme === true){
                sumprimer(element ,data)
                }
            }
        })
    });
}
let idmodifie = null
function modifier(target,data){
    idmodifie = target.id
    modal.classList.remove('hidden')
    btnsave.textContent ="modifie"
    textmodifie.textContent="modifier une plante"

    name.value = target.name
    scientifique.value = target.scientificName
    catigor.value = target.category
    exposition.value = target.exposition
    quantity.value = target.quantity
    prix.value = target.price
    image.value = target.image
    
    
}

function sumprimer(target ,data){
    const index = data.findIndex((plant) => {
        return plant.id === target.id
    })
    if (index !== -1) {
        data.splice(index, 1)
    }
    afficherplanet(data)
}
export function rtidmodi(){
    return idmodifie
}
export function resetidmodi(){
    idmodifie = null
}