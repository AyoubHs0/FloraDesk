const btnsave = document.querySelector('#save-planet')
const form = document.querySelector('#form')
const name = document.querySelector('#nom')
const scientifique = document.querySelector('#scientifique')
const catigory = document.querySelector('#catigory')
const exposition = document.querySelector('#exposition')
const quantity = document.querySelector('#quantite')
const prix = document.querySelector('#prix')
const image = document.querySelector('#image')
export function validation(){
 form.addEventListener('submit',(e)=>{
    const nom = name.value
    const scientifiqu = scientifique.value
    const quantite = quantity.value
    const catigori = catigory.value
    const expo = exposition.value
    const price = prix.value
    const imag = image.value 
    e.preventDefault()
    if(!nom || !scientifiqu || !catigori || !quantite || !price || !expo){
        alert("Veuillez remplir tous les champs obligatoires")
        return
    }
    console.log(nom,scientifiqu,quantite,catigori,expo,price)
    if(!/^[A-Za-zÀ-ÿ' -]{2,20}$/.test(nom)){
        alert('"Nom invalide') 
        return}
    if(!/^[A-Za-zÀ-ÿ' -]{2,20}$/.test(scientifiqu)){
        alert("scientifique invalide") 
        return}
    if(!/^[A-Za-zÀ-ÿ' -]{2,20}$/.test(expo)){
        alert('exposition invalide') 
        return}
    if(!/^(0|[1-9]\d{0,3})$/.test(quantite)){
        alert('quantité invalide') 
        return
    }
    if(/^\d{1,6}(\.\d{1,2})?$/.test(prix)){
        alert('prix invalide') 
        return
    }
   


 })
    
 
}