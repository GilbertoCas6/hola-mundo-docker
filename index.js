const express = require('express');
const app = express();
app.get('/', (_, res) => res.send('¡Hola Mundo desde Docker!'));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Escuchando en puerto ${port}`));
