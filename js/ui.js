const modal = document.querySelector('#modal')
const btnform = document.querySelector('#btnform')
const fermerModal = document.querySelector('#frmer-modal')
const Annuler = document.querySelector('#Annuler')
const btnsave = document.querySelector('#save-plant')
const textmodifie = document.querySelector('#text-form')
const form = document.querySelector('#form')
export function afficherform(){
    btnform.addEventListener("click",function(){
        form.reset()
       modal.classList.remove('hidden')
       btnsave.textContent = "Enregistrement";
        textmodifie.textContent = "Ajouter une plante";
    })
    fermerModal.addEventListener('click' , function(){
        modal.classList.add('hidden')
    })
    Annuler.addEventListener('click' , function(){
        modal.classList.add('hidden')
    })
   
}
