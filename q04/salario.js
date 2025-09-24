let salarioInicial = parseFloat(prompt("Digite o salário inicial (ex: 1000):"));
        let salarioAtual = salarioInicial;

        let percentual = 0.015;

        salarioAtual += salarioInicial * percentual;

        for (let ano = 1997; ano <= 2025; ano++) {
            percentual *= 2;
            salarioAtual += salarioAtual * percentual;
        }

        console.log(`Salário atual em 2025: R$ ${salarioAtual.toFixed(2)}`);