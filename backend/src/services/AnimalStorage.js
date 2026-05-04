import { crearObjetoAnimal } from '../utils/AnimalFactory.js';

const ANIMALES_KEY = 'zoologico_animales';

export class AnimalStorage {
    static guardarAnimales(animales) {
        // Se guarda como JSON en LocalStorage
        localStorage.setItem(ANIMALES_KEY, JSON.stringify(animales));
    }

    static obtenerAnimales() {
        const datos = localStorage.getItem(ANIMALES_KEY);
        if (!datos) return [];
        
        const animalesData = JSON.parse(datos);
        
        // Se convierten los objetos literales de JSON a instancias reales de clases (Mamífero, Ave, Reptil)
        return animalesData.map(data => crearObjetoAnimal(data)).filter(a => a !== null);
    }

    static obtenerAnimalPorId(id) {
        const animales = this.obtenerAnimales();
        return animales.find(a => a.id === id) || null;
    }

    static crearAnimal(animal) {
        const animales = this.obtenerAnimales();
        animales.push(animal);
        this.guardarAnimales(animales);
        console.log(`[Storage] Animal ${animal.getNombre()} guardado en localStorage.`);
    }

    static actualizarAnimal(id, nuevosDatos) {
        const animales = this.obtenerAnimales();
        const index = animales.findIndex(a => a.id === id);
        
        if (index !== -1) {
            // Actualizamos propiedades
            const animalActualizado = { ...animales[index], ...nuevosDatos };
            
            // Volvemos a instanciar para no perder los métodos de la clase
            animales[index] = crearObjetoAnimal(animalActualizado);
            
            this.guardarAnimales(animales);
            console.log(`[Storage] Animal con ID ${id} actualizado correctamente en localStorage.`);
        } else {
            console.log(`[Storage] Error: Animal con ID ${id} no encontrado.`);
        }
    }

    static eliminarAnimal(id) {
        let animales = this.obtenerAnimales();
        const cantidadOriginal = animales.length;
        
        animales = animales.filter(a => a.id !== id);
        
        if (animales.length < cantidadOriginal) {
            this.guardarAnimales(animales);
            console.log(`[Storage] Animal con ID ${id} eliminado de localStorage.`);
        } else {
            console.log(`[Storage] Error: Animal con ID ${id} no encontrado para eliminar.`);
        }
    }
}
