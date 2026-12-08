
function abrirTela(numero) {
    document.querySelectorAll(".tela").forEach(function(tela) {
        tela.hidden = true;
    });

    document.querySelectorAll(".aba").forEach(function(botao) {
        botao.classList.remove("selecionada");
        botao.setAttribute("aria-selected", "false");
    });

    document.getElementById("tela" + numero).hidden = false;

    var botao = document.querySelector('[data-tela="' + numero + '"]');
    botao.classList.add("selecionada");
    botao.setAttribute("aria-selected", "true");
}

document.querySelectorAll(".aba").forEach(function(botao) {
    botao.onclick = function() {
        abrirTela(botao.dataset.tela);
    };
});
