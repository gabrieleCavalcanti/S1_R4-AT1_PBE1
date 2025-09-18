const app = require('express')();
const fs = require('fs/promises');
const PORT = 3001;

// atv03

app.get('/operacao/:tipo', (req, res) => {
    try {
        const { tipo } = req.params;
        const { numUm, numDois } = req.query;
        if (!isNaN(numUm) && !isNaN(numDois)) {
            const a = Number(numUm);
            const b = Number(numDois);
            let resultado;

            if (tipo === 'soma') {
                resultado = a + b;
            } else if (tipo === 'subtracao') {
                resultado = a - b;
            } else if (tipo === 'multiplicacao') {
                resultado = a * b;
            } else if (tipo === 'divisao') {
                resultado = b === 0 ? res.send('Erro: divisão por zero!') : a / b;
            } else {
                return res.send('Tipo inválido.');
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

app.listen(PORT, () => console.log(`Atividade 3 rodando na porta ${PORT}`));