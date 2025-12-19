/*FILTRO*/

function filtrarItens(categoria){
    const itens = document.querySelectorAll('#cardapio .item');
    itens.forEach(item =>{
        if(categoria == 'todos' || item.dataset.category == categoria){ item.style.display = 'block';} 
        else {item.style.display = 'none'}});}


/*SLIDE*/

document.addEventListener("DOMContentLoaded", function(){
    const banner = document.getElementById("bannerImg");

    const imagens = ["Imagens/Banner site lanchonete 1.png","Imagens/Banner site lanchonete 2.png"];

        var i = 0;
    function trocarImagem(){
            i++;
            if (i >= imagens.length){i = 0;}banner.src = imagens[i];}

            setInterval(trocarImagem, 5000);
});


/*FORMULARIO*/

function enviarEndereco(){
    const rua = document.getElementById("rua").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const bairro = document.getElementById("bairro").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();
    const cep = document.getElementById("cep").value.trim();


if(rua == ""){
    alert("por favor, informe a rua");
    return false;
}

if(numero == "" || isNaN(numero)){
    alert("por favor, informe um número válido");
    return false;
}

if(bairro == ""){
    alert("por favor, informe o bairro");
    return false;
}

if(cidade == ""){
    alert("por favor, informe a cidade");
    return false;
}

if(estado.length !== 2){
    alert("por favor, informe o estado com duas letras");
    return false;
}

if(cep.length !== 8){
    alert("por favor, informe o cep correto");
    return false;
}

alert("Endereço enviado com sucesso!");
return true;
}