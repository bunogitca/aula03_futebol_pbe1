const express = require("express")
const time = require("../dados.json")

const calcularJogos = () => {
    time.forEach(p=>{
        p.jogos = p.derrotas + p.vitorias + p.empates
    })
}

const calcularPontos = () => {
    time.forEach(p=>{
        p.pontos = p.vitorias*3 + p.empates
    })
}

const mostrartime = (req, res) => {
    calcularJogos()
    calcularPontos()
    res.send(time)
}

const novoTime = (req, res) => {
    if(req.body){
        time.push(req.body)
        res.send("Time registrado")
    }else{
        res.send("Não foi possivel registrar esse time")
    }
}

const app = express()
const porta = 3000
app.use(express.urlencoded({extended:true}))

app.post("/", novoTime)
app.get("/", mostrartime)

app.listen(porta, () => {
    console.log(`Servidor: http://127.0.0.1:${porta}`)
    console.log(`Registro: http://127.0.0.1:5500/registro/`)
})