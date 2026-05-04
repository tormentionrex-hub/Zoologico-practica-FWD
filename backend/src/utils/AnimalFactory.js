import { Mamifero } from '../models/Mamifero.js';
import { Ave } from '../models/Ave.js';
import { Reptil } from '../models/Reptil.js';

export function crearObjetoAnimal(dataAnimal) {
    if (!dataAnimal || !dataAnimal.clase) {
        return null;
    }

    // Identificar la clase del animal y crear la instancia correspondiente
    switch (dataAnimal.clase.toLowerCase()) {
        case 'mamífero':
        case 'mamifero':
            return new Mamifero(dataAnimal.id, dataAnimal.nombre, dataAnimal.especie, dataAnimal.tienePelo);
        case 'ave':
            return new Ave(dataAnimal.id, dataAnimal.nombre, dataAnimal.especie, dataAnimal.puedeVolar);
        case 'reptil':
            return new Reptil(dataAnimal.id, dataAnimal.nombre, dataAnimal.especie, dataAnimal.esVenenoso);
        default:
            console.log(`Clase de animal desconocida: ${dataAnimal.clase}`);
            return null;
    }
}
