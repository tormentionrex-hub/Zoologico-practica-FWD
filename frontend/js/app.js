// Importamos las clases y servicios desde el backend
import { AuthService } from '../../backend/src/services/AuthService.js';
import { AnimalStorage } from '../../backend/src/services/AnimalStorage.js';
import { Mamifero } from '../../backend/src/models/Mamifero.js';
import { Ave } from '../../backend/src/models/Ave.js';
import { Reptil } from '../../backend/src/models/Reptil.js';

// DOM Elements
const authActions = document.getElementById('auth-actions');
const adminPanel = document.getElementById('admin-panel');
const formAnimal = document.getElementById('form-animal');
const animalExtraGroup = document.getElementById('animal-extra-group');
const claseSelect = document.getElementById('animal-clase');
const animalesGrid = document.getElementById('animales-grid');

// Modal Elements
const authModal = document.getElementById('auth-modal');
const closeModal = document.getElementById('close-modal');
const authForm = document.getElementById('auth-form');
const toggleAuth = document.getElementById('toggle-auth');
const modalTitle = document.getElementById('modal-title');
const authSubmit = document.getElementById('auth-submit');
const toggleText = document.getElementById('auth-toggle-text');

let isLoginMode = true;

// Imágenes por defecto según clase y nombre específico
const imagenesPorNombre = {
    'Rango': 'https://culturacientifica.com/app/uploads/2016/01/camaleones-640x400.jpg',
    'Skipper': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjaXRYeXhNqfeDzNh-Haa9_01Mb-bUq4shVQ&s'
};

const imagenesPorDefecto = {
    'Mamífero': 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=600', // Leon
    'Ave': 'https://images.unsplash.com/photo-1551415923-a2298c7479db?w=600', // Pinguino genérico
    'Reptil': 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=600' // Reptil genérico
};

// Iniciar aplicación
document.addEventListener('DOMContentLoaded', init);

function init() {
    // Si no hay usuarios, creamos uno admin por defecto (admin / 1234)
    if (localStorage.getItem('zoologico_usuarios') === null) {
        AuthService.registrarUsuario(1, 'admin', '1234', 'Administrador');
    }

    // Inicializar animales de prueba si está vacío
    if (AnimalStorage.obtenerAnimales().length === 0) {
        AnimalStorage.crearAnimal(new Mamifero(101, "Simba", "León", true));
        AnimalStorage.crearAnimal(new Ave(102, "Skipper", "Pingüino", false));
        AnimalStorage.crearAnimal(new Reptil(103, "Rango", "Camaleón", false));
    }

    renderHeader();
    renderAnimales();
    setupEventListeners();
}

function renderHeader() {
    const usuarioActual = AuthService.obtenerUsuarioActual();
    authActions.innerHTML = '';

    if (usuarioActual) {
        authActions.innerHTML = `
            <span>Hola, <strong>${usuarioActual.username}</strong></span>
            <button id="btn-logout" class="btn btn-outline-white">Cerrar Sesión</button>
        `;
        adminPanel.style.display = 'block'; // Mostrar panel
        
        document.getElementById('btn-logout').addEventListener('click', () => {
            AuthService.logout();
            renderHeader();
            renderAnimales(); // Recargar grid sin botones admin
        });
    } else {
        authActions.innerHTML = `
            <button id="btn-login" class="btn btn-outline-white">Iniciar Sesión</button>
            <button id="btn-register" class="btn btn-primary">Registrarse</button>
        `;
        adminPanel.style.display = 'none'; // Ocultar panel
        
        document.getElementById('btn-login').addEventListener('click', () => openModal(true));
        document.getElementById('btn-register').addEventListener('click', () => openModal(false));
    }
}

function renderAnimales() {
    const animales = AnimalStorage.obtenerAnimales();
    const isAdmin = AuthService.obtenerUsuarioActual() !== null;
    
    animalesGrid.innerHTML = '';
    
    animales.forEach(animal => {
        // Usar herencia para obtener información extra
        let extraInfo = '';
        if (animal instanceof Mamifero) extraInfo = `¿Tiene pelo?: ${animal.tienePelo ? 'Sí' : 'No'}`;
        if (animal instanceof Ave) extraInfo = `¿Puede volar?: ${animal.puedeVolar ? 'Sí' : 'No'}`;
        if (animal instanceof Reptil) extraInfo = `¿Es venenoso?: ${animal.esVenenoso ? 'Sí' : 'No'}`;

        const imgSrc = imagenesPorNombre[animal.nombre] || imagenesPorDefecto[animal.clase] || imagenesPorDefecto['Mamífero'];

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img">
                <img src="${imgSrc}" alt="${animal.nombre}">
            </div>
            <div class="card-content">
                <h3>${animal.nombre}</h3>
                <p><strong>Especie:</strong> ${animal.especie}</p>
                <p><strong>Clase:</strong> ${animal.clase}</p>
                <p><small>${extraInfo}</small></p>
                
                <div class="card-actions">
                    <button class="btn btn-outline-dark btn-sound" data-id="${animal.id}">Hacer Sonido</button>
                    ${isAdmin ? `<button class="btn btn-danger btn-delete" data-id="${animal.id}">Eliminar</button>` : ''}
                </div>
            </div>
        `;
        animalesGrid.appendChild(card);
    });

    // Eventos para Eliminar
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            if(confirm('¿Estás seguro de eliminar a este animal?')) {
                AnimalStorage.eliminarAnimal(id);
                renderAnimales();
            }
        });
    });

    // Eventos para Hacer Sonido
    document.querySelectorAll('.btn-sound').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            const animal = AnimalStorage.obtenerAnimalPorId(id);
            if(animal) {
                // Alerta en la UI y log en consola original del backend
                alert(`¡Escucha! ${animal.nombre} está haciendo ruido. (Revisa la consola F12)`);
                animal.emitirSonido();
            }
        });
    });
}

function setupEventListeners() {
    // Cambio en el Select de Clase
    claseSelect.addEventListener('change', (e) => {
        const clase = e.target.value;
        animalExtraGroup.innerHTML = ''; // Limpiar
        
        if (clase === 'Mamífero') {
            animalExtraGroup.innerHTML = `
                <select id="animal-extra-val" required>
                    <option value="">¿Tiene pelo?</option>
                    <option value="true">Sí</option>
                    <option value="false">No</option>
                </select>
            `;
        } else if (clase === 'Ave') {
            animalExtraGroup.innerHTML = `
                <select id="animal-extra-val" required>
                    <option value="">¿Puede volar?</option>
                    <option value="true">Sí</option>
                    <option value="false">No</option>
                </select>
            `;
        } else if (clase === 'Reptil') {
            animalExtraGroup.innerHTML = `
                <select id="animal-extra-val" required>
                    <option value="">¿Es venenoso?</option>
                    <option value="true">Sí</option>
                    <option value="false">No</option>
                </select>
            `;
        }
    });

    // Enviar Formulario de Agregar Animal
    formAnimal.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = parseInt(document.getElementById('animal-id').value);
        const nombre = document.getElementById('animal-nombre').value;
        const especie = document.getElementById('animal-especie').value;
        const clase = document.getElementById('animal-clase').value;
        const extraVal = document.getElementById('animal-extra-val').value === 'true';

        let nuevoAnimal;
        if (clase === 'Mamífero') nuevoAnimal = new Mamifero(id, nombre, especie, extraVal);
        else if (clase === 'Ave') nuevoAnimal = new Ave(id, nombre, especie, extraVal);
        else if (clase === 'Reptil') nuevoAnimal = new Reptil(id, nombre, especie, extraVal);

        if (nuevoAnimal) {
            // Verificamos si el ID ya existe
            if(AnimalStorage.obtenerAnimalPorId(id)) {
                alert('El ID ya está en uso. Usa otro por favor.');
                return;
            }
            
            AnimalStorage.crearAnimal(nuevoAnimal);
            formAnimal.reset();
            animalExtraGroup.innerHTML = '';
            renderAnimales();
            alert(`¡${nombre} agregado al Zoológico con éxito!`);
        }
    });

    // Cerrar Modal
    closeModal.addEventListener('click', () => authModal.style.display = 'none');
    
    // Cambiar entre Login y Register
    toggleAuth.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(!isLoginMode);
    });

    // Enviar Formulario de Auth
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (isLoginMode) {
            // Lógica Login
            if (AuthService.login(user, pass)) {
                authModal.style.display = 'none';
                renderHeader();
                renderAnimales();
                authForm.reset();
            } else {
                alert('Credenciales incorrectas');
            }
        } else {
            // Lógica Register
            const id = Math.floor(Math.random() * 1000);
            if (AuthService.registrarUsuario(id, user, pass, 'Administrador')) {
                alert('¡Usuario registrado con éxito! Ahora puedes iniciar sesión.');
                openModal(true); // Pasar a modo login
            } else {
                alert('Ese nombre de usuario ya existe');
            }
        }
    });
}

function openModal(loginMode) {
    isLoginMode = loginMode;
    modalTitle.innerText = isLoginMode ? 'Iniciar Sesión' : 'Registrarse';
    authSubmit.innerText = isLoginMode ? 'Entrar' : 'Registrar Cuenta';
    
    if (isLoginMode) {
        toggleText.innerHTML = '¿No tienes cuenta? <a href="#" id="toggle-auth">Regístrate</a>';
    } else {
        toggleText.innerHTML = '¿Ya tienes cuenta? <a href="#" id="toggle-auth">Inicia Sesión</a>';
    }
    
    // Re-bind click event
    document.getElementById('toggle-auth').addEventListener('click', (e) => {
        e.preventDefault();
        openModal(!isLoginMode);
    });

    authModal.style.display = 'flex';
}
