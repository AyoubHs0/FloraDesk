let refe = document.querySelector('#refe')
let unitestock = document.querySelector('#unite')
let totalprix = document.querySelector('#totaleprix')
export async function getdata(){
    try{
        let response = await fetch("/data/plants.json")
        if(!response.ok){
            throw new Error("error de chargement")
        }
        let data = await response.json()
        return data

    }catch(error){
        console.error(error)
    }


}
export function numberAfficher(plants){
    refe.textContent =plants.length
    let unite = plants.reduce(function(acc,plans){
        return acc + plans.quantity
    },0)
    unitestock.textContent = unite
    let total = plants.reduce(function(acc,plans){
        return acc + (plans.price * plans.quantity)
    },0)
    totalprix.textContent = total

}