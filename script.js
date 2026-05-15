function abrirCheckout(){
    document.getElementById('modal').style.display = 'flex';
}

function fecharCheckout(){
    document.getElementById('modal').style.display = 'none';
}

function irPagamento(){
    let nome = document.getElementById('nome').value;
    let email = document.getElementById('email').value;

    if(nome === "" || email === ""){
        alert("Preencha seus dados para continuar.");
        return;
    }

    // COLE AQUI O SEU LINK DO MERCADO PAGO
    window.location.href = "COLE_AQUI_SEU_LINK_DO_MERCADO_PAGO";
}