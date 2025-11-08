const app = require('./index');
const port = process.env.PORT || 4000; // cambia a 4000
app.listen(port, () => console.log(`Servidor escuchando en el puerto ${port}`));
