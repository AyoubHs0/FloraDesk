const modal = document.querySelector('#modal')
const btnform = document.querySelector('#btnform')
const fermerModal = document.querySelector('#frmer-modal')
const Annuler = document.querySelector('#Annuler')

export function afficherform(){
    btnform.addEventListener("click",function(){
       modal.classList.remove('hidden')
    })
    fermerModal.addEventListener('click' , function(){
        modal.classList.add('hidden')
    })
    Annuler.addEventListener('click' , function(){
        modal.classList.add('hidden')
    })
   
}
