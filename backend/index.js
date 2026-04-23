const express = require("express")
const app = express()
const cors = require("cors")

const conn  = require("./db/conn")
const Paciente = require("./models/Paciente")
const pacienteController = require("./controller/paciente.controller")

const hostname = "localhost"
const port = 3000

//------Middlewares------
app.use(express.urlencoded({ extended: true}))
app.use(express.json())
app.use(cors())
//---------------------
//------Rotas------

app.post("/paciente", pacienteController.cadastrar)
app.post("/pacientes", pacienteController.listar)


app.get("/", (req, res) =>{
    res.status(200).json({ message: "App rodando!" })
})

//----------------- 
//Iniciando o servidor
conn.sync()
.then(() => {
    app.listen(port, hostname, () => {
        console.log(`Servidor rodando em http://${hostname}:${port}/`)
    })
}).catch((err)=>{
    console.error("Não foi possível conectar ao banco de dados: ", err)
})