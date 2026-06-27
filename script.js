function revelarMensagem() {
    document.getElementById("mensagem").innerText = "67";
}

function mostrarNome() {
    let nome = document.getElementById("nomeUsuario").value;

    document.getElementById("resultadoNome").innerText = "bem-vindo, " + nome + "!";  
}