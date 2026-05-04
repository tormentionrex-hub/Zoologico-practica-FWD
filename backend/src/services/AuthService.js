import { Usuario } from '../models/Usuario.js';
import { UsuarioStorage } from './UsuarioStorage.js';

const SESION_ACTUAL_KEY = 'zoologico_sesion_actual';

export class AuthService {
    static registrarUsuario(id, username, password, rol) {
        const nuevoUsuario = new Usuario(id, username, password, rol);
        return UsuarioStorage.registrarUsuario(nuevoUsuario);
    }

    static login(username, password) {
        const usuario = UsuarioStorage.validarCredenciales(username, password);
        if (usuario) {
            localStorage.setItem(SESION_ACTUAL_KEY, JSON.stringify(usuario));
            usuario.iniciarSesion();
            return true;
        } else {
            console.log("[Auth] Error: Usuario o contraseña incorrectos.");
            return false;
        }
    }

    static logout() {
        const usuarioData = localStorage.getItem(SESION_ACTUAL_KEY);
        if (usuarioData) {
            const u = JSON.parse(usuarioData);
            const instanciaUsuario = new Usuario(u.id, u.username, u.password, u.rol);
            instanciaUsuario.cerrarSesion();
            localStorage.removeItem(SESION_ACTUAL_KEY);
        } else {
            console.log("[Auth] No hay ninguna sesión activa para cerrar.");
        }
    }

    static obtenerUsuarioActual() {
        const datos = localStorage.getItem(SESION_ACTUAL_KEY);
        if (!datos) return null;
        
        const u = JSON.parse(datos);
        return new Usuario(u.id, u.username, u.password, u.rol);
    }

    static verificarSesion() {
        const usuario = this.obtenerUsuarioActual();
        if (usuario) {
            console.log(`[Auth] Sesión verificada: El usuario '${usuario.username}' está activo.`);
            return true;
        } else {
            console.log("[Auth] No hay ninguna sesión activa actualmente.");
            return false;
        }
    }
}
