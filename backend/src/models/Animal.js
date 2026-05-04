export class Animal {
    constructor(id, nombre, especie, clase) {
        this.id = id;
        this.nombre = nombre;
        this.especie = especie;
        this.clase = clase;
    }

    mostrarInformacion() {
        console.log(`[ID: ${this.id}] ${this.nombre} - Especie: ${this.especie} - Clase: ${this.clase}`);
    }

    getNombre() {
        return this.nombre;
    }

    getEspecie() {
        return this.especie;
    }

    getClase() {
        return this.clase;
    }
}
