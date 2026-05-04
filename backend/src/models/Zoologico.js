export class Zoologico {
    constructor(nombre) {
        this.nombre = nombre;
        this.animales = [];
    }

    agregarAnimal(animal) {
        this.animales.push(animal);
        console.log(`Animal ${animal.getNombre()} agregado al zoológico ${this.nombre}.`);
    }

    eliminarAnimal(id) {
        const index = this.animales.findIndex(a => a.id === id);
        if (index !== -1) {
            const eliminado = this.animales.splice(index, 1)[0];
            console.log(`Animal ${eliminado.getNombre()} eliminado del zoológico.`);
        } else {
            console.log(`No se encontró un animal con el ID ${id}.`);
        }
    }

    listarAnimales() {
        console.log(`\n--- Animales en ${this.nombre} ---`);
        if (this.animales.length === 0) {
            console.log("No hay animales actualmente en el zoológico.");
        } else {
            this.animales.forEach(animal => animal.mostrarInformacion());
        }
    }

    buscarAnimal(id) {
        const animal = this.animales.find(a => a.id === id);
        if (animal) {
            return animal;
        } else {
            console.log(`No se encontró un animal con el ID ${id}.`);
            return null;
        }
    }

    mostrarInformacion() {
        console.log(`=== Zoológico: ${this.nombre} ===`);
        console.log(`Total de animales registrados: ${this.animales.length}`);
    }
}
