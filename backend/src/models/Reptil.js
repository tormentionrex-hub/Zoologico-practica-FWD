import { Animal } from './Animal.js';

export class Reptil extends Animal {
    constructor(id, nombre, especie, esVenenoso = false) {
        super(id, nombre, especie, 'Reptil');
        this.esVenenoso = esVenenoso; // Atributo específico de reptil
    }

    emitirSonido() {
        console.log(`${this.nombre} (Reptil) está siseando.`);
    }

    desplazarse() {
        console.log(`${this.nombre} está reptando cerca del suelo.`);
    }

    mostrarInformacion() {
        super.mostrarInformacion();
        console.log(`  -> Es un reptil. ¿Es venenoso?: ${this.esVenenoso ? 'Sí' : 'No'}`);
    }
}
