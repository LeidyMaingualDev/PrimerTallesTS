function procesarNotas(notas: number[]): Promise<string> {
    return new Promise((resolve, reject) => {

        let suma = 0;

        for (const nota of notas) {
            suma += nota;
        }

        const promedio = suma / notas.length;

        if (promedio >= 3) {
            resolve("Aprobado con promedio " + promedio);
        } else {
            reject("Reprobado con promedio " + promedio);
        }
    });
}


procesarNotas([3, 4, 2.5])
    .then(mensaje => console.log(mensaje))
    .catch(error => console.log(error));
