//ex 1 - Olá Mundo
//imprime a mensagem na tela
console.log("Olá, TypeScript!");
//ex 2 - Variáveis simples
//declarando os tipos primitivos e o valor das variáveis 
var nome = "Eduardo";
var idade = 38;
var cidade = "São Paulo";
// imprimito tdo em um console
console.log("Meu nome \u00E9 ".concat(nome, ", tenho ").concat(idade, " anos e moro em ").concat(cidade, "."));
//ex 3 - Par ou ímpar
//definindo a var numero 
var numero = 17;
// se ela for par (resultado da operação = 0)
if (numero % 2 === 0) {
    console.log("".concat(numero, " \u00E9 PAR"));
}
else {
    // caso ele não seja totalmente divisível 
    console.log("".concat(numero, " \u00E9 \u00CDMPAR"));
}
//ex 4 - maioridade
var idadePessoa = 16;
// se idadePessoa fo maior ou igual a 18
if (idadePessoa >= 18) {
    console.log("Maior de idade.");
}
else {
    //senão, se for menor 
    console.log("Menor de idade.");
}
//ex 5 - médias notas
//definindo 3 variáveis 
var n1 = 7;
var n2 = 5;
var n3 = 9;
// calculando a média
var media = (n1 + n2 + n3) / 3;
//imprimindo a nota
//o to.Fixed() faz arredontar a média em duas casas decimais 
console.log("M\u00E9dia: ".concat(media.toFixed(2)));
//se a media for maior ou igual a 6
if (media >= 6) {
    console.log("Aprovado");
}
else {
    // senão
    console.log("Reprovado");
}
//ex 6 - apovado com faltas
var materia = "Matemática";
var nota = 8;
var faltas = 12;
//se nota for maior ou igual a 7 E ter menos ou 10 faltas
if (nota >= 7 && faltas <= 10) {
    console.log("Aprovado em ".concat(materia, " (nota: ").concat(nota, ", faltas: ").concat(faltas, ")"));
}
else {
    //se nota for menor ou igual a 7 E ter mais que 10 faltas
    console.log("Reprovado em ".concat(materia, " (nota: ").concat(nota, ", faltas: ").concat(faltas, ")"));
}
//ex 7 - tabuada
var base = 7;
//criando um for 
// enquanto i for menor ou igual a 10
// cada rodada será adicionado +1
for (var i = 1; i <= 10; i++) {
    //cada rodada irá imprimir a multiplicação
    console.log("".concat(base, " x ").concat(i, " = ").concat(base * 1));
}
//ex 8 - Contagem regresssiva
//criando um loop com o for 
//vai rodar enquanto o i for igual ou maior que i
//cada rodada irá subtrair -1
for (var i = 10; i >= 1; i--) {
    console.log(i);
}
console.log("Lançar foguete!");
//ex 9 - função soma
/*criando uma função para domar dois números
define tbm os tipos de a e b
retorna sempre um number
*/
function somar(a, b) {
    return a + b;
}
//chamando a função soma e armazenado o valor em uma variável
var resultadoSoma = somar(12, 30);
//imprimindo a variável
console.log("Soma: ".concat(resultadoSoma));
//ex 10 - Calculadora simples
/*criando uma função de uma calculadora
definindo os tipos de entrada que ele recebe
retorna um number
*/
function calcular(a, b, op) {
    if (op === "+")
        return a + b;
    if (op === "-")
        return a - b;
    if (op === "*")
        return a * b;
    if (op === "/") {
        //se o b for = 0
        if (b === 0) {
            console.log("Erro: divisão por zero");
            // o NaN (not a number), tem o tipo number
            //então respeitaque a funçao sempre retorna um number 
            return NaN;
        }
        return a / b;
    }
    //se não digitar nenhum desses operadores 
    console.log("Operação inválida. Use +, -, * o /.");
    return NaN;
}
//chamando a função 
console.log("10 + 5 = ".concat(calcular(10, 5, "+")));
console.log("10 - 5 = ".concat(calcular(10, 5, "-")));
console.log("10 * 5 = ".concat(calcular(10, 5, "*")));
console.log("10 / 5 = ".concat(calcular(10, 5, "/")));
//ex 11 - Juros simples
//criando uma função para calcular juros simples
function jurosSimples(capital, taxa, tempo) {
    return capital + (capital * taxa * tempo);
}
// Exemplo:
var capital = 1000;
var taxa = 0.05;
var tempo = 12;
//criando um váriavel p chamar a função e armazenar seu valor 
var vfSimples = jurosSimples(capital, taxa, tempo);
//imprimir o valor com duas casas decimais
console.log("Juros simples -> VF: R$ ".concat(vfSimples.toFixed(2)));
//ex 12 - juros compostos
//criando uma função para calcular juros compostos
function jurosCompostos(capital, taxa, tempo) {
    //o Math.pow() função para calcular uma exponenciação
    //vai adicionar + 1 na taxa e elevá-la ao tempo
    return capital * Math.pow(1 + taxa, tempo);
}
var capitalC = 1000;
var taxaC = 0.05;
var tempoC = 12;
var vfCompostos = jurosCompostos(capitalC, taxaC, tempoC);
//imprimir o valor com duas casas decimais
console.log("Juros compostos -> VF: R$ ".concat(vfCompostos.toFixed(2)));
//ex 13 - Conversor temperatura
//função para converter uma temperatura celsius em fahrenheit
function celsiusParaFahrenheit(celsius) {
    return celsius * 1.8 + 32;
}
//definindo a temp em celsius 
var c = 25;
//armazenando a função em f
var f = celsiusParaFahrenheit(c);
//imprimir o valor com uma casa decimal
console.log("".concat(c, "\u00B0C equivalem a ").concat(f.toFixed(1), "\u00B0F"));
//ex 14 - sistemas de notas
function conceito(nota) {
    //nota maior ou igual a 90
    if (nota >= 90)
        return "A";
    //nota maior ou igual a 80
    else if (nota >= 80)
        return "B";
    //nota maior ou igual a 70
    else if (nota >= 70)
        return "C";
    //nota maior ou igual a 60
    else if (nota >= 60)
        return "D";
    //senão
    else
        return "F";
}
// Exemplos:
console.log("Nota 95 -> Conceito ".concat(conceito(95)));
console.log("Nota 82 -> Conceito ".concat(conceito(82)));
console.log("Nota 73 -> Conceito ".concat(conceito(73)));
console.log("Nota 61 -> Conceito ".concat(conceito(61)));
console.log("Nota 42 -> Conceito ".concat(conceito(42)));
