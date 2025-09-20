var regex = document.getElementById("busqueda");
var mostrar = document.getElementById("mostrarbtn");
var texto = document.getElementById("textohilo");

function recuento() {
    let reg = regex.value;
    let text = texto.value;
    let regexp = new RegExp(reg, "gi");
    let contar = text.match(regexp)
    const total = contar ? contar.length: 0;

    alert('el total de letras/frases de *'+reg+ '* encontradas es de :'+total);
}

mostrar.addEventListener("click", recuento);
