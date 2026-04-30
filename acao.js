function executarCalculo() {
    
    let precoAlcool = Number(document.getElementById('alcool').value);
    let precoGasolina = Number(document.getElementById('gasolina').value);
    let campoTexto = document.getElementById('relacao');
    


    if (precoAlcool > 0 && precoGasolina > 0) {
        let resultado = precoAlcool / precoGasolina;

        if (resultado <= 0.7) {
            campoTexto.innerText = "Álcool";
        } else {
            campoTexto.innerText = "Gasolina";
        }
    } else {
        campoTexto.innerText = "Preencha os valores!";
    }
    limpar()
}

function limpar(){
    document.getElementById("gasolina").value = "";
    document.getElementById("alcool").value = "";
}

function limitar(){
    campo.value = campo.value
    .replace(/\D/g, "").slice(0, 5);
}
