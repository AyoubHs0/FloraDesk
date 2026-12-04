
import { afficherplanet } from "./inventory.js";
import { numberAfficher } from "./Api.js";

let inprecherche = document.querySelector('#inprecherche');
let meg = document.querySelector('#messagetext');
let categorie = document.querySelector('#catigorie');
let tri = document.querySelector('#filter');

export function filtercart(plants) {

    function appliquerFiltres() {

        let text = inprecherche.value.toLowerCase().trim();

        let resultat = plants.filter((plant) => {

            return plant.name.toLowerCase().includes(text) ||
                   plant.scientificName.toLowerCase().includes(text);

        });

        if (categorie.value !== "tout") {

            resultat = resultat.filter((plant) => {
                return plant.category === categorie.value;
            });

        }

        if (resultat.length === 0) {
            meg.classList.remove('hidden');
        } else {
            meg.classList.add('hidden');
        }

        if (tri.value === "nom-asc") {
            resultat.sort((a, b) => a.name.localeCompare(b.name));

        } else if (tri.value === "nom-desc") {
            resultat.sort((a, b) => b.name.localeCompare(a.name));

        } else if (tri.value === "prix-asc") {
            resultat.sort((a, b) => a.price - b.price);

        } else if (tri.value === "prix-desc") {
            resultat.sort((a, b) => b.price - a.price);

        } else if (tri.value === "quantite-asc") {
            resultat.sort((a, b) => a.quantity - b.quantity);

        } else if (tri.value === "quantite-desc") {
            resultat.sort((a, b) => b.quantity - a.quantity);
        }

        afficherplanet(resultat);
        numberAfficher(resultat)
    }

    inprecherche.addEventListener('input', appliquerFiltres);
    categorie.addEventListener('change', appliquerFiltres);
    tri.addEventListener('change', appliquerFiltres);
}
