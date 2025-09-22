let mes: number = 4;

switch (mes) {
    case 1: // "case" verifica se a variável "mes" tem o valor especificado e executa o bloco correspondente.
        console.log("Janeiro"); // "console.log" exibe a mensagem no console do navegador ou terminal.
        break; // interrompe a execução para evitar a execução de outros casos - se não colocar o break ele segue executando todos os itens, ou seja, exibe tudo direto.
    case 2:
        console.log("Fevereiro");
        break;
    case 3:
        console.log("Março");
        break;
    case 4:
        console.log("Abril"); // Se "mes" for 4, imprime "Abril" no console.
        break;
    case 5:
        console.log("Maio");
        break;
    case 6:
        console.log("Junho");
        break;
    case 7:
        console.log("Julho");
        break;
    case 8:
        console.log("Agosto");
        break;
    case 9:
        console.log("Setembro");
        break;
    case 10:
        console.log("Outubro");
        break;
    case 11:
        console.log("Novembro");
        break;
    case 12:
        console.log("Dezembro");
        break;
    default: // "default" é executado quando nenhum dos "case" anteriores corresponde ao valor da variável.
        console.log("Mês inválido"); //se "mes" não estiver entre 1 e 12, exibe "Mês inválido".
}