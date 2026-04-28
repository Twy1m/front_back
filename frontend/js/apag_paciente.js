let resposta = document.getElementById('resposta')
let btn_apagar = document.getElementById('btn_apagar')

btn_apagar.addEventListener('click', (e)=>{
    e.preventDefault()
    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/paciente/${id}`, {
        method: 'Delete'
    })
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `<p>Paciente excluído com sucesso!</p>`
        document.querySelector('form').reset()
    })
    .catch((err) => {
        resposta.innerHTML = `<p>Erro ao excluir o paciente.</p>`
        console.error('Erro ao apagar o paciente', err)
    })
})