# Proyecto: Sistema de Gestión de Zoológico

## Mi forma de trabajar

Soy un estudiante que apenas está aprendiendo programación orientada a objetos en JavaScript.  
Por eso, este proyecto lo voy a realizar de una manera básica, sencilla y fácil de entender.

La idea es que el código sea claro, ordenado y natural.  
No busco hacer algo complicado ni usar cosas avanzadas.  
Quiero que se note que estoy aprendiendo y que voy aplicando poco a poco lo visto en clase.

También voy a tratar de que el proyecto se vea humano, como un trabajo hecho por alguien que está empezando y que todavía está practicando.

---

## ¿De qué trata el proyecto?

El proyecto consiste en hacer un sistema sencillo para un zoológico.

El zoológico necesita guardar información de:

- Los usuarios que pueden entrar al sistema
- Los animales que viven en el zoológico

La información debe seguir guardada aunque se recargue la página.  
Para eso se va a usar **localStorage**.

---

## Objetivo

La idea principal es practicar:

- Clases
- Herencia
- Objetos
- Guardar información en localStorage

Todo de una manera básica.

---

# Lo que debe tener el sistema

El sistema debe permitir:

- Registrar usuarios
- Iniciar sesión
- Cerrar sesión
- Ver animales
- Agregar animales
- Eliminar animales
- Actualizar información de animales

---

# Estructura general

Se van a manejar dos grupos de información:

- Usuarios
- Animales

Los dos se van a guardar usando localStorage.

---

# Clases que se van a usar

## Clase Zoologico

Esta clase representa el zoológico.

Debe tener:

- nombre
- lista de animales

Métodos:

- agregarAnimal(animal)
- eliminarAnimal(id)
- listarAnimales()
- buscarAnimal(id)
- mostrarInformacion()

---

## Clase Animal

Será la clase principal para todos los animales.

Debe tener:

- id
- nombre
- especie
- clase

Métodos:

- mostrarInformacion()
- getNombre()
- getEspecie()
- getClase()

---

## Clase Mamifero

Va a heredar de Animal.

Debe tener algo que indique que es mamífero.

Métodos:

- emitirSonido()
- tipoMovimiento()
- mostrarInformacion()

---

## Clase Ave

También hereda de Animal.

Debe tener algo que indique que es ave.

Métodos:

- emitirSonido()
- volar()
- mostrarInformacion()

---

## Clase Reptil

También hereda de Animal.

Debe tener algo que indique que es reptil.

Métodos:

- emitirSonido()
- desplazarse()
- mostrarInformacion()

---

## Clase Usuario

Representa a las personas que pueden entrar al sistema.

Debe tener:

- id
- username
- password
- rol

Métodos:

- iniciarSesion()
- cerrarSesion()
- mostrarInformacion()
- getRol()

---

# Autenticación

Debe existir una parte encargada de manejar usuarios.

Métodos:

- registrarUsuario()
- login()
- logout()
- obtenerUsuarioActual()
- verificarSesion()

Esto servirá para saber quién está usando el sistema.

---

# Guardado de animales en localStorage

Los animales se deben guardar para que no se pierdan.

Métodos:

- guardarAnimales()
- obtenerAnimales()
- obtenerAnimalPorId(id)
- crearAnimal(animal)
- actualizarAnimal(id, animal)
- eliminarAnimal(id)

---

# Guardado de usuarios en localStorage

También se deben guardar los usuarios.

Métodos:

- guardarUsuarios()
- obtenerUsuarios()
- buscarUsuario(username)
- registrarUsuario(usuario)
- validarCredenciales(username, password)

---

# Identificar el tipo de animal

Cuando un animal se recupere del localStorage, se debe revisar qué tipo es.

Para eso se usará:

- crearObjetoAnimal(dataAnimal)

Este método revisa si es mamífero, ave o reptil y crea el objeto correcto.

---

# Funciones que debe cumplir

El sistema debe poder hacer esto:

1. Registrar usuario
2. Iniciar sesión
3. Mostrar lista de animales
4. Identificar qué tipo de animal es
5. Agregar animales
6. Eliminar animales
7. Actualizar información
8. Cerrar sesión

---

# Persistencia de datos

Se usará localStorage para guardar:

- usuarios
- animales

Así la información sigue ahí aunque se recargue la aplicación.

Importante:

localStorage solo se usará para guardar datos.

La lógica principal del proyecto debe estar hecha con clases y objetos.

---

# Cómo pienso hacerlo

Mi idea es hacerlo simple.

Primero:

- Crear las clases

Después:

- Probar que funcionen

Luego:

- Conectar todo con localStorage

Y al final:

- Hacer las funciones básicas del sistema

No quiero hacerlo complicado.  
Prefiero que funcione bien, se entienda y se vea como un proyecto de aprendizaje.

---

# Requisitos que debo cumplir

- Usar clases en JavaScript
- Usar herencia
- Guardar datos con localStorage
- Separar la lógica de los datos
- Usar módulos de JavaScript

---

# Nota personal

Como todavía estoy aprendiendo, es posible que algunas partes las haga de forma sencilla.

Lo importante en este proyecto es entender cómo funcionan los objetos, cómo se relacionan y cómo guardar información de forma básica.
