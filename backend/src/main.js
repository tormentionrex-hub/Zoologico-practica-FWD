import { Zoologico } from './models/Zoologico.js';
import { Mamifero } from './models/Mamifero.js';
import { Ave } from './models/Ave.js';
import { Reptil } from './models/Reptil.js';
import { AuthService } from './services/AuthService.js';
import { AnimalStorage } from './services/AnimalStorage.js';

// ---- INICIALIZACIÓN DEL SISTEMA ----
const miZoologico = new Zoologico("Zoológico Safari de Práctica");

console.log("=========================================");
console.log("   SISTEMA DE GESTIÓN DE ZOOLÓGICO (POO) ");
console.log("=========================================\n");

// 1. Registrar un nuevo usuario
console.log("--- 1. Registrar usuarios (Solo la primera vez se registrarán) ---");
AuthService.registrarUsuario(1, "admin", "1234", "Administrador");
AuthService.registrarUsuario(2, "cuidador", "pass", "Cuidador");

// 2. Iniciar sesión
console.log("\n--- 2. Iniciar sesión ---");
AuthService.login("admin", "1234");
AuthService.verificarSesion();

// 5. Agregar nuevos animales al zoológico (y usar localStorage)
console.log("\n--- 5. Agregar nuevos animales (Guardando en LocalStorage) ---");
// Revisamos si ya hay animales guardados para no duplicarlos
let animalesGuardados = AnimalStorage.obtenerAnimales();
if (animalesGuardados.length === 0) {
    console.log("Base de datos vacía. Creando animales iniciales...");
    const leon = new Mamifero(101, "Simba", "León", true);
    const aguila = new Ave(102, "Zeus", "Águila Calva", true);
    const iguana = new Reptil(103, "Spike", "Iguana Verde", false);

    // Guardamos en LocalStorage
    AnimalStorage.crearAnimal(leon);
    AnimalStorage.crearAnimal(aguila);
    AnimalStorage.crearAnimal(iguana);
    
    // Volvemos a obtenerlos
    animalesGuardados = AnimalStorage.obtenerAnimales();
} else {
    console.log("Se encontraron animales previamente guardados en LocalStorage.");
}

// 4. Identificar la clase del animal (Automático al usar crearObjetoAnimal internamente en AnimalStorage)
console.log("\n--- 4. Identificar clases de animales recuperados de LocalStorage ---");
// Agregamos los animales recuperados al objeto Zoologico
animalesGuardados.forEach(animal => miZoologico.agregarAnimal(animal));

// 3. Mostrar la lista de animales del zoológico
console.log("\n--- 3. Mostrar la lista de animales del zoológico ---");
miZoologico.listarAnimales();

// Probando comportamientos específicos por herencia
console.log("\n--- Demostración de métodos heredados ---");
miZoologico.animales.forEach(animal => {
    animal.emitirSonido();
    if (animal instanceof Mamifero) animal.tipoMovimiento();
    if (animal instanceof Ave) animal.volar();
    if (animal instanceof Reptil) animal.desplazarse();
});

// 7. Actualizar información de un animal
console.log("\n--- 7. Actualizar información de un animal ---");
console.log("Actualizando nombre del animal con ID 101 a 'Rey Simba'...");
AnimalStorage.actualizarAnimal(101, { nombre: "Rey Simba" });

// 6. Eliminar animales del zoológico
console.log("\n--- 6. Eliminar un animal del zoológico ---");
console.log("Eliminando a la iguana (ID 103)...");
AnimalStorage.eliminarAnimal(103);

console.log("\n--- Mostrando cambios finales desde LocalStorage ---");
miZoologico.animales = []; // Vaciamos para recargar
AnimalStorage.obtenerAnimales().forEach(a => miZoologico.agregarAnimal(a));
miZoologico.listarAnimales();

// 8. Cerrar sesión del usuario
console.log("\n--- 8. Cerrar sesión ---");
AuthService.logout();
AuthService.verificarSesion();

console.log("\n¡Prueba terminada! Puedes recargar la página (F5) para ver cómo los datos persisten y cambian porque están en localStorage.");
