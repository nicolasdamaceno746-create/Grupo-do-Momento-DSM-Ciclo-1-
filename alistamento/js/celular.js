var itens = document.querySelectorAll(".item");

function abrirItem(item) {
    var jaAberto = item.classList.contains("aberto");
    for (var i = 0; i < itens.length; i++) {
        itens[i].classList.remove("aberto");
    }
    if (!jaAberto) {
        item.classList.add("aberto");
    }
}

for (var i = 0; i < itens.length; i++) {
    itens[i].addEventListener("click", function (evento) {
        if (window.innerWidth > 768) { return; }
        if (evento.target.tagName === "P") { return; }
        abrirItem(this);
    });
}
