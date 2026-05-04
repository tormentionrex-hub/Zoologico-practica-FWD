export class Usuario {
    constructor(id, username, password, rol) {
        this.id = id;
        this.username = username;
        this.password = password; // Nota: en un proyecto real la contraseña estaría encriptada
        this.rol = rol;
    }

    iniciarSesion() {
        console.log(`[Sistema] Usuario ${this.username} ha iniciado sesión exitosamente.`);
    }

    cerrarSesion() {
        console.log(`[Sistema] Usuario ${this.username} ha cerrado sesión.`);
    }

    mostrarInformacion() {
        console.log(`Usuario: [${this.id}] ${this.username} - Rol: ${this.rol}`);
    }

    getRol() {
        return this.rol;
    }
}
