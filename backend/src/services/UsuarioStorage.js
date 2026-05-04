import { Usuario } from '../models/Usuario.js';

const USUARIOS_KEY = 'zoologico_usuarios';

export class UsuarioStorage {
    static guardarUsuarios(usuarios) {
        localStorage.setItem(USUARIOS_KEY, JSON.stringify(usuarios));
    }

    static obtenerUsuarios() {
        const datos = localStorage.getItem(USUARIOS_KEY);
        if (!datos) return [];
        
        const usuariosData = JSON.parse(datos);
        // Transformar de objeto JSON a instancia de la clase Usuario
        return usuariosData.map(u => new Usuario(u.id, u.username, u.password, u.rol));
    }

    static buscarUsuario(username) {
        const usuarios = this.obtenerUsuarios();
        return usuarios.find(u => u.username === username) || null;
    }

    static registrarUsuario(usuario) {
        const usuarios = this.obtenerUsuarios();
        
        // Verificar que el nombre de usuario no esté en uso
        if (this.buscarUsuario(usuario.username)) {
            console.log(`[Storage] Error: El usuario '${usuario.username}' ya existe en el sistema.`);
            return false;
        }

        usuarios.push(usuario);
        this.guardarUsuarios(usuarios);
        console.log(`[Storage] Usuario '${usuario.username}' guardado en localStorage.`);
        return true;
    }

    static validarCredenciales(username, password) {
        const usuario = this.buscarUsuario(username);
        if (usuario && usuario.password === password) {
            return usuario;
        }
        return null; // Credenciales incorrectas o usuario no encontrado
    }
}
