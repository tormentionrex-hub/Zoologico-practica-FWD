import { Animal } from './Animal.js';

export class Mamifero extends Animal {
    constructor(id, nombre, especie, tienePelo = true) {
        // Llama al constructor de la clase padre Animal
        super(id, nombre, especie, 'Mamífero');
        this.tienePelo = tienePelo; // Atributo específico de mamífero
    }

    emitirSonido() {
        console.log(`${this.nombre} (Mamífero) está emitiendo un sonido.`);
    }

    tipoMovimiento() {
        console.log(`${this.nombre} camina o corre por el suelo.`);
    }

    mostrarInformacion() {
        super.mostrarInformacion();
        console.log(`  -> Es un mamífero. ¿Tiene pelo?: ${this.tienePelo ? 'Sí' : 'No'}`);
    }
}
