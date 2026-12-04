// Declaración de la función
function saludar() {
    // Código que se va a ejecutar
    console.log('Hola a toda la clase de SMR2');
}
// Función con parámetros de entrada
function sumar( numero1, numero2 ){
    let resultado = numero1 + numero2;
    console.log( "La suma de los dos números es: " +  resultado );
}
// Parametros de entrada opcionales
function saludarOpcional( nombre = "invitado" ){
    console.log('Hola, ' + nombre );
}

// Funciones con parámetro de salida
function multiplicar( numero1, numero2 ){
    return numero1 * numero2;
}
function cuadrado( x ){
    return x * x;
}
function cubo( x ){
    return x * x * x;
}


// Invocamos a la función desde el código principal
saludar();
sumar( 5, 4 );
saludarOpcional()
saludarOpcional( 'Alberto' )

let resultado = multiplicar(6, 8)
console.log("La multiplicación es: " + resultado)

console.log( cuadrado(2) + cubo(3) )
