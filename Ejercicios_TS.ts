// 🕹️ TypeScript Dojo

// 1️⃣ Variables y tipos – Jugador
// Declara variables para el nombre (string), nivel (number) y activo (boolean) de un jugador.
// Imprime sus valores en consola.

let nombre: string = "David";
let nivel: number = 5;
let activo: boolean = true;

console.log(nombre, nivel, activo);


// 2️⃣ Tipo any – Inventario
// Crea una variable item de tipo any y asígnale primero un string (arma), luego un number (cantidad).
// Muestra el valor en consola después de cada asignación.

let item: any = "Espada";
console.log(item);

item = 3;
console.log(item);


// 3️⃣ Constantes y let – Puntos
// Declara una constante MAX_VIDAS con 3.
// Declara un let vidas que empiece en 3 y se vaya decrementando.
// Imprime ambos valores.

const MAX_VIDAS: number = 3;
let vidas: number = 3;

vidas--;
vidas--;

console.log("MAX_VIDAS:", MAX_VIDAS);
console.log("Vidas actuales:", vidas);


// 4️⃣ Operaciones básicas – Combate
// Crea variables ataque y defensa (números).
// Calcula daño: ataque - defensa.
// Muestra el resultado.

let ataque: number = 10;
let defensa: number = 4;

let dano: number = ataque - defensa;

console.log("Daño:", dano);


// 5️⃣ Funciones simples – Curar
// Crea una función que reciba puntosVida y curacion y devuelva la nueva vida.
// Prueba con 3 valores distintos.

function curar(puntosVida: number, curacion: number): number {
    return puntosVida + curacion;
}

console.log(curar(10, 5));
console.log(curar(20, 3));
console.log(curar(5, 10));


// 6️⃣ Arreglos y forEach – Inventario
// Crea un arreglo de armas (string) y un arreglo de puntos de vida (number).
// Recorre ambos con forEach() y muéstralos.

let armas: string[] = ["Espada", "Arco", "Hacha"];
let vidasArray: number[] = [100, 80, 60];

armas.forEach(arma => console.log(arma));
vidasArray.forEach(vida => console.log(vida));


// 7️⃣ Tuplas – Ítem del jugador
// Crea una tupla [string, number] que represente un arma y su daño.
// Imprímela en consola.

let armaJugador: [string, number] = ["Espada legendaria", 50];

console.log(armaJugador);


// 8️⃣ Interfaces – Personaje
// Define una interfaz Personaje con nombre, nivel y salud.
// Crea un objeto que implemente esta interfaz.

interface Personaje {
    nombre: string;
    nivel: number;
    salud: number;
}

let personaje1: Personaje = {
    nombre: "Arthas",
    nivel: 10,
    salud: 100
};


// 9️⃣ Funciones con interfaces – Presentación
// Crea una función que reciba un objeto Personaje y muestre:
// "Soy <nombre>, nivel <nivel>, con <salud> puntos de vida"

function presentar(personaje: Personaje): void {
    console.log(`Soy ${personaje.nombre}, nivel ${personaje.nivel}, con ${personaje.salud} puntos de vida`);
}

presentar(personaje1);


// 🔟 Enum – Clases de Personaje
// Crea un enum ClasePersonaje con: Guerrero, Mago, Arquero, Sanador.
// Haz una función que reciba un número y retorne el nombre de la clase.

enum ClasePersonaje {
    Guerrero,
    Mago,
    Arquero,
    Sanador
}

function obtenerClase(numero: number): string {
    return ClasePersonaje[numero];
}

console.log(obtenerClase(1));


// 1️⃣1️⃣ Clase básica – Juego
// Crea una clase PersonajeJuego con nombre, nivel y salud.
// Crea un método mostrarInfo() que imprima sus datos.
// Crea un objeto y pruébalo.

class PersonajeJuego {
    nombre: string;
    nivel: number;
    salud: number;

    constructor(nombre: string, nivel: number, salud: number) {
        this.nombre = nombre;
        this.nivel = nivel;
        this.salud = salud;
    }

    mostrarInfo(): void {
        console.log(`Nombre: ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}`);
    }
}

let pj1 = new PersonajeJuego("Leon", 8, 90);
pj1.mostrarInfo();


// 1️⃣2️⃣ Herencia – Especializaciones
// Crea subclases Guerrero (con fuerza) y Mago (con mana).
// Sobrescribe mostrarInfo() para incluir la propiedad extra.

class Guerrero extends PersonajeJuego {
    fuerza: number;

    constructor(nombre: string, nivel: number, salud: number, fuerza: number) {
        super(nombre, nivel, salud);
        this.fuerza = fuerza;
    }

    mostrarInfo(): void {
        console.log(`Guerrero ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}, Fuerza: ${this.fuerza}`);
    }
}

class Mago extends PersonajeJuego {
    mana: number;

    constructor(nombre: string, nivel: number, salud: number, mana: number) {
        super(nombre, nivel, salud);
        this.mana = mana;
    }

    mostrarInfo(): void {
        console.log(`Mago ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}, Mana: ${this.mana}`);
    }
}


// 1️⃣3️⃣ Arreglo de objetos – Batalla
// Crea un arreglo con 4 personajes mezclando Guerrero y Mago.
// Recorre el arreglo y muestra la información de cada uno.

let personajes: PersonajeJuego[] = [
    new Guerrero("Thor", 10, 120, 50),
    new Mago("Merlin", 12, 80, 100),
    new Guerrero("Kratos", 15, 150, 70),
    new Mago("Gandalf", 20, 90, 200)
];

personajes.forEach(p => p.mostrarInfo());


// 1️⃣4️⃣ Funciones genéricas – Loot
// Crea una función genérica que reciba un array de ítems (string o number) y retorne el primero.
// Prueba con armas y pociones.

function obtenerPrimero<T>(array: T[]): T {
    return array[0];
}

let armasLoot = ["Espada", "Hacha", "Daga"];
let pocionesLoot = [10, 20, 30];

console.log(obtenerPrimero(armasLoot));
console.log(obtenerPrimero(pocionesLoot));


// 1️⃣5️⃣ Gestión de juego
// Crea una clase base Jugador con nombre, nivel y salud.
// Subclases:
// JugadorGuerrero → fuerza
// JugadorMago → mana
// Crea un array de 4 jugadores mezclando tipos.
// Recorre el array y muestra la información de cada jugador.

class Jugador {
    nombre: string;
    nivel: number;
    salud: number;

    constructor(nombre: string, nivel: number, salud: number) {
        this.nombre = nombre;
        this.nivel = nivel;
        this.salud = salud;
    }

    mostrarInfo(): void {
        console.log(`Jugador ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}`);
    }
}

class JugadorGuerrero extends Jugador {
    fuerza: number;

    constructor(nombre: string, nivel: number, salud: number, fuerza: number) {
        super(nombre, nivel, salud);
        this.fuerza = fuerza;
    }

    mostrarInfo(): void {
        console.log(`Guerrero ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}, Fuerza: ${this.fuerza}`);
    }
}

class JugadorMago extends Jugador {
    mana: number;

    constructor(nombre: string, nivel: number, salud: number, mana: number) {
        super(nombre, nivel, salud);
        this.mana = mana;
    }

    mostrarInfo(): void {
        console.log(`Mago ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}, Mana: ${this.mana}`);
    }
}

let jugadores: Jugador[] = [
    new JugadorGuerrero("Ares", 10, 100, 40),
    new JugadorMago("Zeus", 12, 80, 120),
    new JugadorGuerrero("Hercules", 15, 150, 60),
    new JugadorMago("Hades", 18, 90, 200)
];

jugadores.forEach(j => j.mostrarInfo());