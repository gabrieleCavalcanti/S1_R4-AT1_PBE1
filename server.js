const app = require('express')();
const PORT = 3001;

// atv06


app.get('/imc', (req, res) => {
    try {
        const { peso, altura } = req.query;
        if (!isNaN(peso) && !isNaN(altura)) {

            const pesoImc = Number(peso);
            const alturaImc = Number(altura);

            const imc = pesoImc / (alturaImc * alturaImc);
            let classificacao;

            if (imc < 18.5) {
                classificacao = 'Baixo peso';
            } else if (imc < 25) {
                classificacao = 'Peso normal';
            } else if (imc < 30) {
                classificacao = 'Sobrepeso';
            } else {
                classificacao = 'Obesidade';
            }

            res.send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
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

app.listen(PORT, () => console.log(`Atividade 6 rodando na porta ${PORT}`));