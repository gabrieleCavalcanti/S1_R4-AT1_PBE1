const app = require('express')();
const fs = require('fs/promises');
const PORT = 3001;

// atv02


app.get('/calculadora', (req, res) => {
    try {
        const { operacao, numUm, numDois } = req.query;
        if (!isNaN(numUm) && !isNaN(numDois)) {
            const a = Number(numUm);
            const b = Number(numDois);
            let resultado;

            if (operacao === 'soma') {
                resultado = a + b;
            } else if (operacao === 'subtracao') {
                resultado = a - b;
            } else if (operacao === 'multiplicacao') {
                resultado = a * b;
            } else if (operacao === 'divisao') {
                resultado = b === 0 ? res.send('Erro: divisão por zero!') : a / b;
            } else {
                return res.send('Operação inválida.');
            }
            res.send(`Resultado: ${resultado}`);
        } else {
            res.status(400).send('O parametro deve ser um número e não pode ser nulo');
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.use((req, res) => {
    res.status(404).send('Página não encontrada');
});

app.listen(PORT, () => console.log(`Atividade 2 rodando na porta ${PORT}`));
