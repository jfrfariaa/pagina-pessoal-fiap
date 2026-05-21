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


// ===== VALIDAÇÃO DE FORMULÁRIO =====
 
var form       = document.getElementById("formContato");
var inputNome  = document.getElementById("nome");
var inputEmail = document.getElementById("email");
var inputMsg   = document.getElementById("mensagem");
 
// Elementos de erro
function criarErro(inputEl, id) {
    var span = document.createElement("span");
    span.id = id;
    span.className = "erro-campo";
    inputEl.parentNode.insertBefore(span, inputEl.nextSibling);
    return span;
}
 
var erroNome  = criarErro(inputNome,  "erroNome");
var erroEmail = criarErro(inputEmail, "erroEmail");
var erroMsg   = criarErro(inputMsg,   "erroMensagem");
 
// Funções de validação individuais
function validarNome() {
    var valor = inputNome.value.trim();
    if (valor.length < 3) {
        mostrarErro(inputNome, erroNome, "⚠ Nome deve ter pelo menos 3 caracteres e conter apenas letras");
        return false;
    }
    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(valor)) {
        mostrarErro(inputNome, erroNome, "⚠ Nome deve conter apenas letras");
        return false;
    }
    limparErro(inputNome, erroNome);
    return true;
}
 
function validarEmail() {
    var valor = inputEmail.value.trim();
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(valor)) {
        mostrarErro(inputEmail, erroEmail, "⚠ Digite um e-mail válido (exemplo@dominio.com)");
        return false;
    }
    limparErro(inputEmail, erroEmail);
    return true;
}
 
function validarMensagem() {
    var valor = inputMsg.value.trim();
    if (valor.length < 10) {
        mostrarErro(inputMsg, erroMsg, "⚠ Mensagem deve ter pelo menos 10 caracteres");
        return false;
    }
    limparErro(inputMsg, erroMsg);
    return true;
}
 
function mostrarErro(inputEl, spanEl, texto) {
    inputEl.classList.add("campo-erro");
    spanEl.textContent = texto;
}
 
function limparErro(inputEl, spanEl) {
    inputEl.classList.remove("campo-erro");
    spanEl.textContent = "";
}
 
// Validação em tempo real (ao sair do campo)
inputNome.addEventListener("blur", validarNome);
inputEmail.addEventListener("blur", validarEmail);
inputMsg.addEventListener("blur", validarMensagem);
 
// Limpa erro enquanto digita
inputNome.addEventListener("input", function() { if (inputNome.classList.contains("campo-erro")) validarNome(); });
inputEmail.addEventListener("input", function() { if (inputEmail.classList.contains("campo-erro")) validarEmail(); });
inputMsg.addEventListener("input", function() { if (inputMsg.classList.contains("campo-erro")) validarMensagem(); });
 
// Submit
form.addEventListener("submit", function(e) {
    e.preventDefault();
 
    var nomeOk  = validarNome();
    var emailOk = validarEmail();
    var msgOk   = validarMensagem();
 
    if (!nomeOk || !emailOk || !msgOk) {
        return; // Para aqui se houver erros
    }
 
    // Simula envio com console.log
    var dados = {
        nome:     inputNome.value.trim(),
        email:    inputEmail.value.trim(),
        mensagem: inputMsg.value.trim()
    };
 
    console.log("=== Dados do formulário a serem enviados ===");
    console.log("Nome:",     dados.nome);
    console.log("E-mail:",   dados.email);
    console.log("Mensagem:", dados.mensagem);
    console.log("============================================");
 
    // Reseta o formulário
    form.reset();
    limparErro(inputNome,  erroNome);
    limparErro(inputEmail, erroEmail);
    limparErro(inputMsg,   erroMsg);
 
    // Exibe mensagem de sucesso no HTML (substitui o form)
    exibirSucesso(dados.nome);
});
 
function exibirSucesso(nome) {
    var caixaContato = form.closest(".caixa");
 
    // Cria o banner de sucesso
    var sucesso = document.createElement("div");
    sucesso.id = "mensagemSucesso";
    sucesso.innerHTML =
        "<span class='sucesso-icone'>✓</span>" +
        "<strong>Mensagem enviada com sucesso!</strong>" +
        "<p>Obrigado por entrar em contato, " + nome + "! Retornarei em breve.</p>";
 
    // Substitui o conteúdo da caixa pelo sucesso
    caixaContato.innerHTML = "<h2 id='contato'>Contato</h2>";
    caixaContato.appendChild(sucesso);
}