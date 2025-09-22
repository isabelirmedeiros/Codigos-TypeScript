//ex 1 - Olá Mundo
//imprime a mensagem na tela
console.log("Olá, TypeScript!");

console.log("");

//ex 2 - Variáveis simples
//declarando os tipos primitivos e o valor das variáveis 
let nome: string = "Eduardo";
let idade: number = 38;
let cidade: string = "São Paulo";
// imprimito tdo em um console
console.log(`Meu nome é ${nome}, tenho ${idade} anos e moro em ${cidade}.`);

console.log("");

//ex 3 - Par ou ímpar
//definindo a var numero 
let numero: number = 17;
// se ela for par (resultado da operação = 0)
if(numero % 2 === 0){
    console.log(`${numero} é PAR`);
} else {
    // caso ele não seja totalmente divisível 
    console.log(`${numero} é ÍMPAR`);
}

console.log("");

//ex 4 - maioridade
let idadePessoa: number = 16;
// se idadePessoa fo maior ou igual a 18
if(idadePessoa >= 18){
    console.log("Maior de idade.");
} else {
    //senão, se for menor 
    console.log("Menor de idade.");
}

console.log("");

//ex 5 - médias notas
//definindo 3 variáveis 
let n1: number = 7;
let n2: number = 5;
let n3: number = 9;

// calculando a média
let media: number = (n1 + n2 + n3) / 3;

//imprimindo a nota
//o to.Fixed() faz arredontar a média em duas casas decimais 
console.log(`Média: ${media.toFixed(2)}`);

//se a media for maior ou igual a 6
if (media >= 6) {
    console.log("Aprovado");
} else {
    // senão
    console.log("Reprovado");
}

console.log("");

//ex 6 - apovado com faltas

let materia: string = "Matemática";
let nota: number = 8;
let faltas: number = 12;

//se nota for maior ou igual a 7 E ter menos ou 10 faltas
if (nota >= 7 && faltas <= 10){
    console.log(`Aprovado em ${materia} (nota: ${nota}, faltas: ${faltas})`);
} else {
    //se nota for menor ou igual a 7 E ter mais que 10 faltas
    console.log(`Reprovado em ${materia} (nota: ${nota}, faltas: ${faltas})`);
}


console.log("");

//ex 7 - tabuada

let base: number = 7;
//criando um for 
// enquanto i for menor ou igual a 10
// cada rodada será adicionado +1
for(let i = 1; i <= 10; i++){
    //cada rodada irá imprimir a multiplicação
    console.log(`${base} x ${i} = ${base * 1}`);
}

console.log("");

//ex 8 - Contagem regresssiva
//criando um loop com o for 
//vai rodar enquanto o i for igual ou maior que i
//cada rodada irá subtrair -1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

console.log("Lançar foguete!");


console.log("");

//ex 9 - função soma
/*criando uma função para domar dois números
define tbm os tipos de a e b
retorna sempre um number
*/
function somar(a: number, b: number): number {
    return a + b;
    }
//chamando a função soma e armazenado o valor em uma variável
let resultadoSoma = somar(12, 30);
//imprimindo a variável
console.log(`Soma: ${resultadoSoma}`);

console.log("");

//ex 10 - Calculadora simples
/*criando uma função de uma calculadora
definindo os tipos de entrada que ele recebe
retorna um number
*/
function calcular (a: number, b: number, op: string): number {
    if (op === "+") return a + b;
    if(op === "-") return a - b;
    if(op === "*") return a * b;
    if(op === "/"){
        //se o b for = 0
        if (b === 0){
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
console.log(`10 + 5 = ${calcular(10, 5, "+")}`);
console.log(`10 - 5 = ${calcular(10, 5, "-")}`);
console.log(`10 * 5 = ${calcular(10, 5, "*")}`);
console.log(`10 / 5 = ${calcular(10, 5, "/")}`);

console.log("");

//ex 11 - Juros simples
//criando uma função para calcular juros simples
function jurosSimples(capital: number, taxa: number, tempo: number): number {
    return capital + (capital * taxa * tempo);
}

// Exemplo:
let capital = 1000;
let taxa = 0.05;
let tempo = 12;
//criando um váriavel p chamar a função e armazenar seu valor 
let vfSimples = jurosSimples(capital, taxa, tempo);
//imprimir o valor com duas casas decimais
console.log(`Juros simples -> VF: R$ ${vfSimples.toFixed(2)}`);


console.log("");

//ex 12 - juros compostos
//criando uma função para calcular juros compostos
function jurosCompostos(capital: number, taxa: number, tempo: number): number {
    //o Math.pow() função para calcular uma exponenciação
    //vai adicionar + 1 na taxa e elevá-la ao tempo
    return capital * Math.pow(1 + taxa, tempo);
}

let capitalC = 1000;
let taxaC = 0.05;
let tempoC = 12;

let vfCompostos = jurosCompostos(capitalC, taxaC, tempoC);
//imprimir o valor com duas casas decimais
console.log(`Juros compostos -> VF: R$ ${vfCompostos.toFixed(2)}`);


console.log("");

//ex 13 - Conversor temperatura
//função para converter uma temperatura celsius em fahrenheit
function celsiusParaFahrenheit(celsius: number): number {
    return celsius * 1.8 + 32;
}

//definindo a temp em celsius 
let c = 25;
//armazenando a função em f
let f = celsiusParaFahrenheit(c);
//imprimir o valor com uma casa decimal
console.log(`${c}°C equivalem a ${f.toFixed(1)}°F`);


console.log("");

//ex 14 - sistemas de notas
function conceito(nota: number): string {
    //nota maior ou igual a 90
    if (nota >= 90) return "A";
    //nota maior ou igual a 80
    else if (nota >= 80) return "B";
    //nota maior ou igual a 70
    else if (nota >= 70) return "C";
    //nota maior ou igual a 60
    else if (nota >= 60) return "D";
    //senão
    else return "F";
}

// Exemplos:
console.log(`Nota 95 -> Conceito ${conceito(95)}`);
console.log(`Nota 82 -> Conceito ${conceito(82)}`);
console.log(`Nota 73 -> Conceito ${conceito(73)}`);
console.log(`Nota 61 -> Conceito ${conceito(61)}`);
console.log(`Nota 42 -> Conceito ${conceito(42)}`);


