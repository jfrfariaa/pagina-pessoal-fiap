// ===== MENU MOBILE — Drawer lateral com overlay =====

var abrirMenuBtn  = document.getElementById("abrirMenu");
var fecharMenuBtn = document.getElementById("fecharMenu");
var menu          = document.getElementById("menuMobile");

// Cria o overlay dinamicamente
var overlay = document.createElement("div");
overlay.id = "overlayMenu";
document.body.appendChild(overlay);

function abrirMenuFn() {
    menu.classList.add("aberto");
    overlay.classList.add("ativo");
    document.body.style.overflow = "hidden";
}

function fecharMenuFn() {
    menu.classList.remove("aberto");
    overlay.classList.remove("ativo");
    document.body.style.overflow = "";
}

abrirMenuBtn.onclick  = abrirMenuFn;
fecharMenuBtn.onclick = fecharMenuFn;
overlay.onclick       = fecharMenuFn;

// Fecha ao clicar em qualquer link do menu
var linksMenu = menu.querySelectorAll("a");
linksMenu.forEach(function(link) {
    link.addEventListener("click", fecharMenuFn);
});


// ===== ACCORDION — Detalhes das Habilidades =====

var botaoAcc    = document.getElementById("botaoAccordion");
var conteudoAcc = document.getElementById("conteudoAccordion");

botaoAcc.onclick = function() {
    var estaAberto = conteudoAcc.style.display === "block";
    conteudoAcc.style.display = estaAberto ? "none" : "block";
    botaoAcc.classList.toggle("ativo", !estaAberto);
};


// ===== BOTÃO VOLTAR AO TOPO =====

var voltarBtn = document.getElementById("voltarTopo");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        voltarBtn.classList.add("visivel");
    } else {
        voltarBtn.classList.remove("visivel");
    }
});

voltarBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
};