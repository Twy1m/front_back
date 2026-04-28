let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e)=>{
    e.preventDefault()
    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/paciente/${id}`)
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += `<p>Nome: ${dados.nome}`
        resposta.innerHTML += `Peso: ${dados.peso}</p>`
        resposta.innerHTML += `Altura: ${dados.altura}`
        document.querySelector('form').reset()
    })
    .catch((err)=>{
        console.error('Erro ao consultar o paciente',err)
    })
})