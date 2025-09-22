/*
ex 1 - positivo ou negativo
verifique se um número é positivo ou negativo 
*/
let numero: number = -5;
// se número for maior ou igual a 1
if (numero >= 0){
    console.log(`${numero} é positivo.`);
} else {
    //senão
    console.log(`${numero} é negativo.`);
}

console.log("");

/*
ex 2 - par ou ímpar
verifique se um número é par ou ímpar
*/
let valor: number = 12;
// se valor dividindo por 2 for totalmente divisível
if (valor % 2 === 0) {
    console.log(`${valor} é par.`);
} else {
    //senão
    console.log(`${valor} é ímpar.`);
}

console.log("");

/*
ex 3 - maioridade
verifique se a pessoa é maior ou menor de idade
*/
let idade: number = 17;
//se idade for igual ou maior que 18
if (idade >= 18) {
    console.log("Maior de idade.");
} else {
    //senão
    console.log("Menor de idade.");
} 

console.log("");

/*
ex 4 - nota de aprovação
verifique se o aluno foi aprovado (nota >= 6)
*/
let nota: number = 5;
//se nota for maior ou igual a 6 
if (nota >= 6) {
    console.log("Aluno aprovado.");
} else {
    //senão 
    console.log("Aluno reprovado.");
}

console.log("");

/*
ex 5 - classificação etária
Criança (<12), Adolescente (12–17), Adulto (18–59), Idoso (60+)
*/
let idadePessoa: number = 35;
//se a idade for menor que 12
if (idadePessoa < 12) {
    console.log("Criança");
} else if (idadePessoa < 18) {//senão, se for menor que 18
    console.log("Adolescente");
} else if (idadePessoa < 60) {//senão, se for menor que 60
    console.log("Adulto");
} else {
    //senão
    console.log("Idoso");
}

console.log("");

/*
ex 6 - nota e faltas
aprovado se nota >= 7 e faltas <= 10
*/
let materia: string = "Matemática";
let notaFinal: number = 8;
let faltas: number = 12;
//se nota final for maior ou igual a 7
// E ter 10 ou menos faltas
if (notaFinal >= 7 && faltas <= 10) {
    console.log(`Aprovado em ${materia}.`);
} else {
    //senão
    console.log(`Reprovado em ${materia}.`);
}

console.log("");

/*
ex 7 - login simples
verifique se usuário e senha estão corretos
*/
let usuario: string = "admin";
let senha: string = "1234";
//se ususário E senha forem os certos 
if (usuario === "admin" && senha === "1234") {
    console.log("Login realizado com sucesso!");
} else {
    //senão
    console.log("Usuário ou senha inválidos.");
}

console.log("");

/*
ex 8 - desconto por idade
idosos (60+) têm desconto
*/
let idadeCliente: number = 65;
//se idade for maior ou igual à 60
if (idadeCliente >= 60) {
    console.log("Cliente tem direito a desconto.");
} else {
    //senão
    console.log("Cliente não tem desconto.");
}

console.log("");

/*
ex 9 - senha forte
verifique se a senha tem pelo menos 8 caracteres
*/
let senhaNova: string = "abc12345";
//se a quantidade de caracteres em senhaNova for maior ou igual a 8
if (senhaNova.length >= 8) {
    console.log("Senha forte.");
} else {
    // senão
    console.log("Senha fraca. Deve ter 8 ou mais caracteres.");
}

console.log("");

/*
ex 10 - maior número
mostre qual número é maior entre dois valores
*/
let a: number = 25;
let b: number = 42;
//se a for maior que b
if (a > b) {
    console.log(`${a} é maior que ${b}.`);
} else if (b > a) {
    //senão, se b for maior que a 
    console.log(`${b} é maior que ${a}.`);
} else {
    //senão
    console.log("Os números são iguais.");
}

console.log("");

/*
ex 11 - dia da semana
mostre se o dia é útil (1–5) ou final de semana (6–7)
*/
let dia: number = 6; //1 = segunda, 2 = terça ...7 = domingo
// se dia for maior ou igual a 1 E menor ou igual a 5
if (dia >= 1 && dia <= 5) {
    console.log("Dia útil.");
} else if (dia === 6 || dia === 7) {
    //senão, se dia for igual a 6 OU a 7
    console.log("Final de semana.");
} else {
    console.log("Número inválido para dia.");
}

console.log("");

/*
ex 12 - faixa de notas
A (>=90), B (>=80), C (>=70), D (>=60), F (<60)
*/
let notaAluno: number = 82;
//se nota fo maior ou igual a 90
if (notaAluno >= 90) {
    console.log("Conceito A");
} else if (notaAluno >= 80) {
    //senão se, for maior ou igual a 80
    console.log("Conceito B");
} else if (notaAluno >= 70) {
    //senão se, for maior ou igual a 70
    console.log("Conceito C");
} else if (notaAluno >= 60) {
    //senão se, for maior ou igual a 60
    console.log("Conceito D");
} else {
    //senão
    console.log("Conceito F");
}

console.log("");

/*
ex 13 - temperatura
frio (<15), agradável (15–25), quente (>25)
*/
let temperatura: number = 28;
// se temperatura for menor que 15
if (temperatura < 15) {
    console.log("Está frio.");
} else if (temperatura <= 25) {
    //senão se, temperatuara for menor ou igual a 25
    console.log("Clima agradável.");
} else {
    //senão
    console.log("Está quente.");
}

console.log("");

/*
ex 14 - triângulo válido
verifique se 3 lados formam um triângulo
regra: cada lado < soma dos outros dois
*/
let lado1: number = 5;
let lado2: number = 7;
let lado3: number = 10;
// a soma das medidas de dois lados tem que ser maior que a medida do terceiro lado
if (lado1 < lado2 + lado3 &&
    lado2 < lado1 + lado3 &&
    lado3 < lado1 + lado2) {
    console.log("Forma um triângulo válido.");
} else {
    //senão
    console.log("Não forma um triângulo.");
}


