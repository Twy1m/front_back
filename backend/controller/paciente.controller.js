const paciente = require('../models/Paciente')

const cadastrar = async (req, res) =>{
    const valores = req.body

    try {
        await paciente.create(valores)
        res.status(201).json({ message: "Paciente cadastrado com sucesso!" })
    }catch (err) {
        res.status(500).json({ message: "Erro ao cadastrar paciente!" })
    }
}

const listar = async (req, res) =>{

}

module.exports = { cadastrar, listar }