import { getdata } from "./kpi.js";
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
        <img src="img/pencil.png" class="w-8 h-8 object-cover cursor-pointer">
        <img src="img/delete.png" class="w-8 h-8 object-cover cursor-pointer">
        `
        div.appendChild(icons)
        plantsContainer.appendChild(div)
    });
}