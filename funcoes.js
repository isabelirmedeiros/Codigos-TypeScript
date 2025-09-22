//ex 1 - função de sadação
//criando uma função para imprimir um "Olá, mundo!"
function saudacao() {
    console.log("Olá, mundo!");
}
//chamando a função
saudacao();
console.log("");
//ex 2 - funcao com parâmetro
//criando uma fução para imprimir um "Olá <nome>"
//define que vai sempre receber um parâmetro do tipo string
// o void indica que a função não retorna um valor, ela somente executa
function dizerOla(nome) {
    console.log("Ol\u00E1, ".concat(nome, "!"));
}
//chamando a função
dizerOla("Eduardo");
dizerOla("Pietro");
console.log("");
//ex 3 - função com retorno
/*criando a funçao somar, que recebe somente tipos number
e só retorna um number*/
function somar(a, b) {
    return a + b; //retorna a + b
}
//chamando a função
console.log("Resultado: ".concat(somar(10, 5)));
console.log("");
//ex 4 - função de subtração
//criando uma função subtrair, que retorna uma subtração
function subtrair(a, b) {
    return a - b; // retorna a - b
}
//chamando a função
console.log("Resultado: ".concat(subtrair(20, 8)));
console.log("");
//x 5 - função de multiplicação
//função para multiplicar dois valores
function multiplicar(a, b) {
    return a * b; // retorna a * b
}
//chamando a função
console.log("Resultado: ".concat(multiplicar(6, 7)));
console.log("");
//ex 6 - função de divisão
//função para dividir dois valores
function dividir(a, b) {
    // se b for = 0
    if (b === 0) {
        console.log("Erro: divisão por zero");
        //retorna um NaN (Não é número) que tem tipo number
        //respeitando o fato da função so retorna number
        return NaN;
    }
    return a / b;
}
//chamando a função
console.log("Resultado: ".concat(dividir(20, 4)));
console.log("");
//ex 07 - função dobro
//função para dobrar um valor
function dobro(n) {
    return n * 2;
}
//chamando a função
console.log("Dobro de 12 = ".concat(dobro(12)));
console.log("");
//ex 8 - função par ou impar
// função para definir se um número é par ou ímpar
function parOuImpar(n) {
    //se for divisível por 2
    if (n % 2 === 0) {
        return "Par";
    }
    else {
        //senão
        return "Ímpar";
    }
}
//chamando a função
console.log("7 \u00E9 ".concat(parOuImpar(7)));
console.log("");
//ex 9 função média notas
//função para calcular a média de três noas
function media(n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
}
//chamando a função
//definindo valor em duas casas decimais
console.log("M\u00E9dia = ".concat(media(7, 8, 6).toFixed(2)));
console.log("");
//ex 10 - função aprovação
//criando uma fução para verificar se alguém foi aprovado ou não
function verificarAprovacao(nota, faltas) {
    //se not for maior ou igual a 7 E faltas menor ou igual a 10
    if (nota >= 7 && faltas <= 10) {
        return "Aprovado";
    }
    else {
        return "Reprovado";
    }
}
//chamando a função
console.log(verificarAprovacao(8, 5));
console.log(verificarAprovacao(6, 12));
console.log("");
//ex 11 - função fatorial
//função para ver o fatorial de um número 
function fatorial(n) {
    var resultado = 1;
    // criando um loop, cada rodada será -1 de i
    //loop vai coninuar e parar quando 1 for maior a 1
    for (var i = n; i > 1; i--) {
        resultado *= i;
    }
    return resultado;
}
//chamando a função
console.log("Fatorial de 5 = ".concat(fatorial(5)));
console.log("");
//ex 12 - função juros simples
//função para calcular juros simples
function jurosSimples(capital, taxa, tempo) {
    return capital + (capital * taxa * tempo);
}
//chamando a função
//retornar valor com duas casas decimais
console.log("VF = R$ ".concat(jurosSimples(1000, 0.05, 12).toFixed(2)));
console.log("");
//ex 13 - conversão celsius -> fahrenheit
//função para converter uma temp em celsius para fahrenheit
function celsiusParaFahrenheit(c) {
    return c * 1.8 + 32;
}
//chamando a função
console.log("25\u00B0C = ".concat(celsiusParaFahrenheit(25), "\u00B0F"));
console.log("");
//ex 14 - função calculadora
//crinado um função calculadora
function calculadora(a, b, op) {
    if (op === "+")
        return a + b;
    if (op === "-")
        return a - b;
    if (op === "*")
        return a * b;
    if (op === "/") {
        if (b === 0) {
            //se b for = 0
            console.log("Erro: divisão por zero.");
            return NaN; // retorna Não é número (tipo number)
        }
        return a / b;
    }
    console.log("Operador inválido!");
    return NaN;
}
//chamando a função
console.log(calculadora(10, 5, "+"));
console.log(calculadora(10, 5, "-"));
console.log(calculadora(10, 5, "*"));
console.log(calculadora(10, 5, "/"));
