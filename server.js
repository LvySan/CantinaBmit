const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    fs.readFile('public/entrega.html', (erro, dado) => {res.write(dado); res.end();})});

app.post('/resultado', (req, res) => {
    fs.readFile('public/resultado.html', (err, dado) => {html = dado.toString();

        html =  html.replace('{{rua}}', req.body.rua)
                    .replace('{{numero}}', req.body.numero)
                    .replace('{{bairro}}', req.body.bairro)
                    .replace('{{cidade}}', req.body.cidade)
                    .replace('{{estado}}', req.body.estado)
                    .replace('{{cep}}', req.body.cep)
            res.send(html);
    });
});

app.listen(8080, () => {
    console.log("Servidor ON na porta 8080");
});