import { Animal } from './Animal.js';

export class Ave extends Animal {
    constructor(id, nombre, especie, puedeVolar = true) {
        super(id, nombre, especie, 'Ave');
        this.puedeVolar = puedeVolar; // Atributo específico de ave
    }

    emitirSonido() {
        console.log(`${this.nombre} (Ave) está cantando o graznando.`);
    }

    volar() {
        if (this.puedeVolar) {
            console.log(`${this.nombre} está volando por los aires.`);
        } else {
            console.log(`${this.nombre} es un ave pero no puede volar.`);
        }
    }

    mostrarInformacion() {
        super.mostrarInformacion();
        console.log(`  -> Es un ave. ¿Puede volar?: ${this.puedeVolar ? 'Sí' : 'No'}`);
    }
}
