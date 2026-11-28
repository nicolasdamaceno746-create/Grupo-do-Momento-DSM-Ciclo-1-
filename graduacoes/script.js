const botaoTema = document.getElementById("btnTema");

function aplicarTema(escuro) {
    document.body.classList.toggle("tema-escuro", escuro);
    if (botaoTema) {
        botaoTema.setAttribute("aria-pressed", String(escuro));
        let texto = escuro ? "Ativar tema claro" : "Ativar tema escuro";
        botaoTema.setAttribute("aria-label", texto);
        botaoTema.title = texto;
    }
}

let temaSalvo = null;
try { temaSalvo = localStorage.getItem("tema"); } catch (e) {}
aplicarTema(temaSalvo === "escuro");

if (botaoTema) {
    botaoTema.addEventListener("click", function () {
        let escuro = !document.body.classList.contains("tema-escuro");
        aplicarTema(escuro);
        try { localStorage.setItem("tema", escuro ? "escuro" : "claro"); } catch (e) {}
    });
}

const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

function abrirFecharMenu(abrir) {
    menu.classList.toggle("aberto", abrir);
    botaoMenu.setAttribute("aria-expanded", String(abrir));
    botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        abrirFecharMenu(!menu.classList.contains("aberto"));
    });

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { abrirFecharMenu(false); });
    });

    document.addEventListener("click", function (e) {
        if (!menu.contains(e.target) && !botaoMenu.contains(e.target) && !(botaoTema && botaoTema.contains(e.target))) { abrirFecharMenu(false); }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { abrirFecharMenu(false); }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) { abrirFecharMenu(false); }
    });
}
