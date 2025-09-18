const app = require('express')();
const fs = require('fs/promises');
const PORT = 3001;

// atv05


app.get('/saudacao/:nome', (req, res) => {
    try {
        const { nome } = req.params;
        const {hora} = req.query;
        if (!isNaN(hora)) {
            const horario = Number(hora);
            let saudacao;

            if (horario >= 0 && horario < 12) {
                saudacao = 'Bom dia';
            } else if (horario >= 12 && horario < 18) {
                saudacao = 'Boa tarde';
            } else if (horario >= 18 && horario < 24) {
                saudacao = 'Boa noite';
            } else {
                return res.send('Hora inválida. Use um valor entre 0 e 23.');
            }

            res.send(`${saudacao}, ${nome}!`);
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

app.listen(PORT, () => console.log(`Atividade 5 rodando na porta ${PORT}`));