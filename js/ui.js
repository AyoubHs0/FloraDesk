const modal = document.querySelector('#modal')
const btnform = document.querySelector('#btnform')
const fermerModal = document.querySelector('#frmer-modal')

export function afficherform(){
    btnform.addEventListener("click",function(){
       modal.classList.remove('hidden')
    })
    fermerModal.addEventListener('click' , function(){
        modal.classList.add('hidden')
    })
}