        var pagina = document.body;
        function adicionarHover(seletor, propriedade, cor) {
            document.querySelectorAll(seletor).forEach(function (item) {
                item.style.transition = propriedade + " 180ms ease";

                item.addEventListener("mouseenter", function () {
                    item.style.setProperty(propriedade, cor);
                });

                item.addEventListener("mouseleave", function () {
                    item.style.removeProperty(propriedade);
                });
            });
        }

        const layout = pagina.querySelector(".pagina");
        const botaoTema = pagina.querySelector("#btnTema");

        function aplicarTema(escuro) {
            layout.classList.toggle("tema-escuro", escuro);
            const texto = escuro ? "Ativar tema claro" : "Ativar tema escuro";
            botaoTema.setAttribute("aria-label", texto);
            botaoTema.setAttribute("aria-pressed", String(escuro));
            botaoTema.title = texto;
        }

        try {
            aplicarTema(localStorage.getItem("tema") === "escuro");
        } catch {
            aplicarTema(false);
        }

        botaoTema.addEventListener("click", function () {
            const escuro = !layout.classList.contains("tema-escuro");
            aplicarTema(escuro);
            try {
                localStorage.setItem("tema", escuro ? "escuro" : "claro");
            } catch {

            }
        });

        adicionarHover(".campo input", "background-color", "var(--fundo-hover, #e4ebd6)");
        adicionarHover(".cadastrar", "background-color", "#46621f");
        adicionarHover(".cancelar", "background-color", "#c6c6c6");
        adicionarHover(".menu-lateral a", "color", "#ffe2a1");
        adicionarHover(".lema span:not(.bandeira)", "background-color", "var(--fundo-hover, #e4ebd6)");
        adicionarHover(".lema .bandeira", "filter", "brightness(1.4)");
