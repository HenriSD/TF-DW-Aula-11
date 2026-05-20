import express from 'express';
import chalk from 'chalk';

import router from './routes/router.js';
import app from "./bootstrap/app.js";

/** Inicializador */
app();

/** Iniciar roteador */
const web = express();

/** Registrar as Rotas */
web.use('/', router);

// Definição da porta com fallback seguro para a porta 3000
const port = process.env.NODE_WEB_PORT || 3000;

web.listen(port, () => {
    console.log(chalk.green(`Servidor node web rodando na porta ${port}`));
});