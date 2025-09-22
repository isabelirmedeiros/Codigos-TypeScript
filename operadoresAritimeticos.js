//ex 1 - operadores aritimeticos báscos 
// definindo o valor e tipo das variáveis
var a = 10;
var b = 5;
console.log("Soma:", a + b); // Adição
console.log("Subtração:", a - b); // Subtração
console.log("Multiplicação:", a * b); // Multiplicação
console.log("Divisão:", a / b); // Divisão
console.log("Módulo:", a % b); // Resto da divisão
console.log("Exponenciação:", Math.pow(a, b)); // Potenciação
console.log("");
//ex 2 - operadores aritiméticos de incremento de decremento
var contador = 0;
contador++; // Incremento (contador = contador + 1)
console.log("Incremento:", contador);
contador--; // Decremento (contador = contador - 1)
console.log("Decremento:", contador);
console.log("");
//ex 3 - operadores de atribuição
var x = 20;
x += 10; // x = x + 10
console.log("Atribuição de Soma:", x);
x -= 5; // x = x - 5
console.log("Atribuição de Subtração:", x);
x *= 2; // x = x * 2
console.log("Atribuição de Multiplicação:", x);
x /= 4; //  x = x / 4
console.log("Atribuição de Divisão:", x);
x %= 3; // x = x % 3
console.log("Atribuição de Módulo:", x);
console.log("");
// ex 4 - precedência de operadores
// definido a var resultado 
var resultado = 10 + 5 * 2;
console.log("Precedência Padrão:", resultado);
//modificando a variável resultado, agora com os parênteses
resultado = (10 + 5) * 2;
console.log("Uso de Parênteses:", resultado);
console.log("");
//ex 5 - operadores matemáticos em funções
//criando uma função
function calcularQuadrado(num) {
    return Math.pow(num, 2); // num elevado a 2
}
//elevando 4 à 2
console.log("Quadrado de 4:", calcularQuadrado(4));
