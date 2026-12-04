// Ámbito de las variables
console.log('AMBITO DE LAS VARIABLES')

// Tenemos DOS tipos de variables: LOCALES y GLOBALES
// Las variables GLOBALES son declaradas fuera de cualquier función. 
// Y son accesibles desde cualquier parte del programa

// Las variables LOCALES son declaradas DENTRO de la función y solo existen DENTRO de esa funcion

let global = "Soy una variable global";

function mostrar(){
    let _local = "Soy local";
    console.log( _local )
}

mostrar();
//console.log( _local ) // La variable local no se puede alcanzar desde aqui


// EJERCICIO
// Escribe una función areaTriangulo(base, altura) que calcule y devuelva el área de un triángulo.
function areaTriangulo(base, altura){
    return base * altura / 2
}
console.log("Area del triangulo: " +   areaTriangulo( 6, 8 ) );

// Crea una función esPar que reciba un número y devuelva true si es par, false si es impar.