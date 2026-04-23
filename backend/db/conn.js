const { Sequelize } = require("sequelize")
const db = new Sequelize("db_02", "root", "senai", {
    host: "localhost",
    dialect: "mysql",
    port: 3306
})

db.authenticate()
.then(()=>{
    console.log("conexão realizada")
}).catch((err)=>{
    console.error("conexão falhou", err)
})

module.exports =  db 