const app = require('express')();
const fs = require('fs/promises');
const PORT = 3001;

// atv1 

app.get('/soma/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        if (!isNaN(numUm) && !isNaN(numDois)) {
            const resultado = Number(numUm) + Number(numDois);
            res.send(`Resultado da soma: ${resultado}`);
        } else {
            res.status(400).send('O parametro deve ser um número e não pode ser nulo');
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.get('/subtracao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        if (!isNaN(numUm) && !isNaN(numDois)) {
            const resultado = Number(numUm) - Number(numDois);
            res.send(`Resultado da subtração: ${resultado}`);
        } else {
            res.status(400).send('O parametro deve ser um número e não pode ser nulo');
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.get('/multiplicacao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        if (!isNaN(numUm) && !isNaN(numDois)) {
            const resultado = Number(numUm) * Number(numDois);
            res.send(`Resultado da multiplicação: ${resultado}`);
        } else {
            res.status(400).send('O parametro deve ser um número e não pode ser nulo');
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.get('/divisao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        if (!isNaN(numUm) && !isNaN(numDois)) {
            if (Number(numDois) === 0) {
                return res.send('Erro: divisão por zero!');
            }
            const resultado = Number(numUm) / Number(numDois);
            res.send(`Resultado da divisão: ${resultado}`);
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

app.listen(PORT, () => console.log(`Atividade 1 rodando na porta ${PORT}`));