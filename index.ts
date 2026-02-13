//VARIABLES
//Ejercicio 1 – Variables tipadas
let nombre: string = "Leidy";
let edad: number = 17;
let activo: boolean = true;
let nota: number = 4.0;

//Ejercicio 2 – Arreglos tipados
let notas: number[] = [3.5, 4.0, 4.2];
let lenguajes: string[] = ["JavaScript", "TypeScript"];

notas.push(5);
lenguajes.push("Python");

//notas.push("Hola"); Ingreso de valor invalido

//FUNCIONES
//Ejercicio 3 – Función con retorno explícito
function sumar(a: number, b: number): number {
    return a + b;
}

//Ejercicio 4 – Función sin retorno
function saludar(nombre: string): void {
    console.log("Hola " + nombre);
}

//ESTRUCTURAS DE CONTROL
//Ejercicio 5 - Condicionales
function verificarEdad(edad: number): void {
    if (edad >= 18) {
        console.log("Mayor de edad");
    } else {
        console.log("Menor de edad");
    }
}

//Ejercicio 6 - Múltiples condiciones
function evaluarNota(nota: number): void {
    if (nota >= 4.5) {
        console.log("Excelente");
    } else if (nota >= 3) {
        console.log("Aprobado");
    } else {
        console.log("Reprobado");
    }
}

//CICLOS
//Ejercicio 7 – For
function contarHasta(numero: number): void {
    for (let i = 1; i <= numero; i++) {
        console.log(i);
    }
}

//Ejercicio 8 - Ciclo con arreglos
function multiplicarPorDos(arreglo: number[]): void {
    for (const numero of arreglo) {
        console.log(numero * 2);
    }
}


//CALLBACKS
//Ejercicio 9 – Callback simple
function procesarNumero(
    numero: number,
    callback: (valor: number) => void
): void {
    const resultado = numero * 2;
    callback(resultado);
}

procesarNumero(5, function(resultado) {
    console.log("Resultado:", resultado);
});

//Ejercicio 10 – Callback con condición
function validarNumero(
    numero: number,
    callback: (valor: number) => void
): void {
    if (numero > 0) {
        callback(numero);
    } else {
        console.log("Error: número negativo");
    }
}

//PROMESAS
//Ejercicio 11 – Promesa básica
function multiplicarPorCinco(numero: number): Promise<number> {
    return new Promise((resolve, reject) => {
        if (numero > 0) {
            resolve(numero * 5);
        } else {
            reject("Error: número inválido");
        }
    });
}

//Ejercicio 12 – Consumir promesa
multiplicarPorCinco(2)
    .then(resultado => {
        console.log("Resultado:", resultado);
    })
    .catch(error => {
        console.log(error);
    });


