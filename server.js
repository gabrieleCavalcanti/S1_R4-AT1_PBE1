const app = require('express')();
const fs = require('fs/promises');
const PORT = 3001;

// atv04


app.get('/ano/:ano', (req, res) => {
    try {
        const { ano } = req.params;
        if (!isNaN(ano)) {
            const anoNum = Number(ano);
            const verificacao = (anoNum % 4 === 0 && anoNum % 100 !== 0) || (anoNum % 400 === 0);
            const mensagem = verificacao ? `O ano ${anoNum} é bissexto` : `O ano ${anoNum} não é bissexto`;

           res.send(mensagem);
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

app.listen(PORT, () => console.log(`Atividade 4 rodando na porta ${PORT}`));
