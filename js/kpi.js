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