const express = require('express');
const bodyParser = require('body-parser');
const path =require ('path');
const methodOverride = require('method-override');

//routas
const pacienteRouter = require('./routes/Paciente');
const basculaRouter = require('./routes/Bascula');


const app = express();
const port = 3000;


app.use(bodyParser.urlencoded({ extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('method'));


app.set('view engine', 'ejs');
app.set('view', './src/views');


app.get('/', (req, res) => {
    res.send('¡Hola como ta mi gente!')
})



app.use('/Paciente', pacienteRouter);
app.use('/Bascula', basculaRouter);


app.listen(port, (req, res) => {
    console.log('Servidor escuchando en http://localhost:${port}');
})