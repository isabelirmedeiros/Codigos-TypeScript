/*
ex 1 - contador simples
conte de 1 a 10 usando while
*/
var i = 1;
//enquanto i menor ou igual a 10
while (i <= 10) {
    console.log(i);
    i++; // incrementa para não travar o loop
}
console.log("");
/*
ex 2 - contagem regressiva
conte de 10 até 1 com while e ao final escreva "FIM"
*/
var n = 10;
//enquanto n for maior ou igual a 1
while (n >= 1) {
    console.log(n);
    n--; //cada rodada irá subtrair -1 de n
}
console.log("FIM");
console.log("");
/*
ex 3 - soma 1..N
some todos os números de 1 até N (N = 100)
*/
var N = 100;
var soma = 0;
var k = 1;
//enquanto k for menor ou igual a N
while (k <= N) {
    //vai fazer soma + k
    //cada rodada que passar irá somar k + o valor armazenado em soma
    soma += k;
    k++; //soamr +1
}
console.log("Soma de 1 at\u00E9 ".concat(N, " = ").concat(soma));
console.log("");
/*
ex 4 – tabuada com while
mostre a tabuada de um número base (ex.: 7) de 1 a 10.
*/
var base = 7;
var mult = 1;
//enquanto mult for menor ou igual a 10
while (mult <= 10) {
    console.log("".concat(base, " x ").concat(mult, " = ").concat(base * mult));
    mult++; //incrementar +1
}
console.log("");
/*
ex 5 – pares até 50
imprima apenas números pares de 1 a 50.
*/
var x = 1;
//x for menor ou igual 50
while (x <= 50) {
    //somente números totalmente divisíveis por 2
    if (x % 2 === 0) {
        console.log(x);
    }
    x++; //incrementar +1
}
console.log("");
/*
ex 6 – fatorial
calcule 5! usando while (5*4*3*2*1).
*/
var num = 5;
var fat = 1;
var c = num;
//enquanto c for maior que 1
while (c > 1) {
    fat *= c; // fat = fat * c
    c--; //decrementa 1
}
console.log("".concat(num, "! = ").concat(fat));
console.log("");
/*
ex 7 – Fibonacci com while
imprima os 10 primeiros números da sequência.
*/
var a = 0;
var b = 1;
var termos = 10;
var contador = 1;
//enquanto contador for menor ou igual a termos
while (contador <= termos) {
    console.log(a);
    //criando a variável próximo 
    var proximo = a + b;
    a = b;
    b = proximo;
    contador++;
}
console.log("");
/*
ex 8 – soma de array com while
some os valores de um array.
*/
var valores = [10, 20, 30, 40, 50];
var idx = 0;
var total = 0;
while (idx < valores.length) {
    total += valores[idx];
    idx++;
}
console.log("Total = ".concat(total));
console.log("");
/*
ex 9 – Maior valor do array
percorra o array e encontre o maior elemento.
*/
var nums = [5, 12, 3, 27, 9, 27, 1];
var iMax = 0;
var maior = nums[0];
while (iMax < nums.length) {
    if (nums[iMax] > maior) {
        maior = nums[iMax];
    }
    iMax++;
}
console.log("Maior valor = ".concat(maior));
console.log("");
/*
ex 10 – Busca linear com while
verifique se um valor existe no array; se achar, pare (break).
*/
var lista = ["sql", "ts", "js", "python", "go"];
var alvo = "python";
var pos = 0;
var encontrado = false;
//enquanto pos for menor que a quantidade de itens na lista
while (pos < lista.length) {
    //se o item dentro da lista na posição determinada por pos 
    //for igual a alvo
    if (lista[pos] === alvo) {
        encontrado = true;
        break; // interrompe o loop quando encontra
    }
    pos++;
}
console.log(encontrado ? "Encontrado em lista[".concat(pos, "]") : "Não encontrado");
console.log("");
/*
ex 11 – inverter string
monte uma nova string com os caracteres na ordem inversa.
*/
var texto = "TypeScript";
var invertido = "";
var p = texto.length - 1; //qntd de caracteres em texto -1
//enquanto p for maior ou igual a 0
while (p >= 0) {
    //vai pegar o caractere que representa em texto 
    // e adicionar em invertido
    invertido += texto[p];
    p--; //decremento
}
console.log("Original: ".concat(texto));
console.log("Invertido: ".concat(invertido));
console.log("");
/*
ex 12 – palíndromo
verifique se a palavra é igual quando lida ao contrário.
*/
var palavra = "radar";
var esq = 0;
var dir = palavra.length - 1;
var ehPalindromo = true;
//enquanto esq for maior que dir
while (esq < dir) {
    //se o caractere de palavra na posição esq for diferente que em palavra
    if (palavra[esq] !== palavra[dir]) {
        ehPalindromo = false;
        break;
    }
    esq++;
    dir--;
}
console.log(ehPalindromo ? "É palíndromo" : "Não é palíndromo");
console.log("");
/*
ex 13 – do...while
some números aleatórios de 1 a 10 até ultrapassar 50.
(sem entrada do usuário; apenas demontração de do...while)
*/
var acumulador = 0;
var sorteado;
do {
    // "Simula" um número entre 1 e 10 (inteiro)
    sorteado = Math.floor(Math.random() * 10) + 1;
    acumulador += sorteado;
    console.log("Sorteado: ".concat(sorteado, " | Acumulado: ").concat(acumulador));
} while (acumulador <= 50); //enquanto for menor ou igual a 50
console.log("Limite atingido!");
console.log("");
/*
ex 14 – continue
liste números de 1 a 20, pulando múltiplos de 3.
*/
var m = 1;
//enquanto m for menor ou igual que 20
while (m <= 20) {
    //se m for totalmente divisível por 3
    if (m % 3 === 0) {
        m++; // importante incrementar antes de continuar
        continue; // pula o restante e volta ao while
    }
    console.log(m);
    m++;
}
