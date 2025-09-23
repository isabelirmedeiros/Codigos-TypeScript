//Isabeli Rosa de MEdeiros - RA: 2503388

/*
ex 1 - contador simples
conte de 1 a 10 usando while
*/

let i: number = 1;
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
let n: number = 10;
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

let N: number = 100;
let soma: number = 0;
let k: number = 1;
//enquanto k for menor ou igual a N
while (k <= N) {
    //vai fazer soma + k
    //cada rodada que passar irá somar k + o valor armazenado em soma
    soma += k; 
    k++; //soamr +1
}

console.log(`Soma de 1 até ${N} = ${soma}`);

console.log("");

/*
ex 4 – tabuada com while
mostre a tabuada de um número base (ex.: 7) de 1 a 10.
*/

let base: number = 7;
let mult: number = 1;
//enquanto mult for menor ou igual a 10
while (mult <= 10) {
    console.log(`${base} x ${mult} = ${base * mult}`);
    mult++; //incrementar +1
}

console.log("");

/*
ex 5 – pares até 50
imprima apenas números pares de 1 a 50.
*/
let x: number = 1;
//x for menor ou igual 50
while (x <= 50) {
    //somente números totalmente divisíveis por 2
    if (x % 2 === 0) {
    console.log(x);
    }
  x++;//incrementar +1
}

console.log("");

/*
ex 6 – fatorial
calcule 5! usando while (5*4*3*2*1).
*/
let num: number = 5;
let fat: number = 1;
let c: number = num;
//enquanto c for maior que 1
while (c > 1) {
    fat *= c; // fat = fat * c
    c--; //decrementa 1
}

console.log(`${num}! = ${fat}`);

console.log("");

/*
ex 7 – Fibonacci com while
imprima os 10 primeiros números da sequência.
*/
let a: number = 0;
let b: number = 1;
let termos: number = 10;
let contador: number = 1;
//enquanto contador for menor ou igual a termos
while (contador <= termos) {
    console.log(a);
    //criando a variável próximo 
    let proximo = a + b;
    a = b;
    b = proximo;
    contador++;
}

console.log("");

/*
ex 8 – soma de array com while
some os valores de um array.
*/
let valores: number[] = [10, 20, 30, 40, 50];
let idx: number = 0;
let total: number = 0;

while (idx < valores.length) {
    total += valores[idx];
    idx++;
}

console.log(`Total = ${total}`);

console.log("");

/*
ex 9 – Maior valor do array
percorra o array e encontre o maior elemento.
*/

let nums: number[] = [5, 12, 3, 27, 9, 27, 1];
let iMax: number = 0;
let maior: number = nums[0];

while (iMax < nums.length) {
    if (nums[iMax] > maior) {
        maior = nums[iMax];
    }
    iMax++;
}

console.log(`Maior valor = ${maior}`);

console.log("");

/*
ex 10 – Busca linear com while
verifique se um valor existe no array; se achar, pare (break).
*/
let lista: string[] = ["sql", "ts", "js", "python", "go"];
let alvo: string = "python";
let pos: number = 0;
let encontrado: boolean = false;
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

console.log(encontrado ? `Encontrado em lista[${pos}]` : "Não encontrado");

console.log(""); 

/*
ex 11 – inverter string
monte uma nova string com os caracteres na ordem inversa.
*/
let texto: string = "TypeScript";
let invertido: string = "";
let p: number = texto.length - 1;//qntd de caracteres em texto -1
//enquanto p for maior ou igual a 0
while (p >= 0) {
    //vai pegar o caractere que representa em texto 
    // e adicionar em invertido
    invertido += texto[p]; 
    p--; //decremento
}

console.log(`Original: ${texto}`);
console.log(`Invertido: ${invertido}`);

console.log(""); 


/*
ex 12 – palíndromo
verifique se a palavra é igual quando lida ao contrário.
*/
let palavra: string = "radar";
let esq: number = 0;
let dir: number = palavra.length - 1;
let ehPalindromo: boolean = true;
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
let acumulador: number = 0;
let sorteado: number;

do {
     // "Simula" um número entre 1 e 10 (inteiro)
    sorteado = Math.floor(Math.random() * 10) + 1;
    acumulador += sorteado;
    console.log(`Sorteado: ${sorteado} | Acumulado: ${acumulador}`);
} while (acumulador <= 50); //enquanto for menor ou igual a 50

console.log("Limite atingido!");

console.log("");


/*
ex 14 – continue
liste números de 1 a 20, pulando múltiplos de 3.
*/
let m: number = 1;
//enquanto m for menor ou igual que 20
while (m <= 20) {
    //se m for totalmente divisível por 3
    if (m % 3 === 0) {
        m++;       // importante incrementar antes de continuar
        continue;  // pula o restante e volta ao while
    }
    console.log(m);
    m++;
}

 
