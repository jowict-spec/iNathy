import { atualizarContador } from "./utils.js";

const formCadastro = document.querySelector("#form-cadastro");
const formLogin = document.querySelector("#form-login");
const mensagem = document.querySelector("#mensagem-acesso");
const linkEntrar = document.querySelector(".link-entrar");

// Ler usuários
function lerUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if (!Array.isArray(usuarios)) {
        throw new Error("Cadastro local inválido.");
    }
    return usuarios;
}

// Buscar usuário
function buscarUsuario(email) {
    const usuarios = lerUsuarios();
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email === email) {
            return usuarios[i];
        }
    }
    return null;
}

// Ler sessão
export function obterUsuarioAtual() {
    const email = localStorage.getItem("usuarioLogado");
    if (email === null) {
        return null;
    }
    return buscarUsuario(email);
}

// Cadastrar usuário de teste
function cadastrarUsuario(evento) {
    evento.preventDefault();
    try {
        const nome = document.querySelector("#nome-cadastro").value.trim();
        const campoEmail = document.querySelector("#email-cadastro");
        const email = campoEmail.value.trim().toLowerCase();
        const senha = document.querySelector("#senha-cadastro").value;
        const confirmar = document.querySelector("#confirmar-senha").value;

        if (nome === "" || email === "" || senha.trim() === "" || confirmar === "") {
            throw new Error("Preencha todos os campos.");
        }
        if (!campoEmail.validity.valid) {
            throw new Error("Informe um e-mail válido.");
        }
        if (senha.length < 6) {
            throw new Error("A senha precisa ter pelo menos 6 caracteres.");
        }
        if (senha !== confirmar) {
            throw new Error("As senhas não coincidem.");
        }
        if (buscarUsuario(email) !== null) {
            throw new Error("Este e-mail já está cadastrado.");
        }

        const usuarios = lerUsuarios();
        usuarios.push({ nome: nome, email: email, senha: senha });
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        window.location.href = "login.html";
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Validar login
function fazerLogin(evento) {
    evento.preventDefault();
    try {
        const email = document.querySelector("#email-login").value.trim().toLowerCase();
        const senha = document.querySelector("#senha-login").value;
        const usuario = buscarUsuario(email);

        if (usuario === null || usuario.senha !== senha) {
            throw new Error("E-mail ou senha incorretos.");
        }
        localStorage.setItem("usuarioLogado", email);
        window.location.href = "index.html";
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Encerrar sessão
function sair() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
}

// Atualizar cabeçalho
function atualizarAcesso() {
    const usuario = obterUsuarioAtual();
    if (usuario !== null && linkEntrar) {
        const botao = document.createElement("button");
        botao.className = "link-entrar botao-sair";
        botao.textContent = "Sair";
        botao.addEventListener("click", sair);
        const acoes = document.querySelector(".acoes-cabecalho");
        acoes.removeChild(linkEntrar);
        acoes.appendChild(botao);
    }
}

// Eventos dos formulários
if (formCadastro) {
    formCadastro.addEventListener("submit", cadastrarUsuario);
}
if (formLogin) {
    formLogin.addEventListener("submit", fazerLogin);
}
try {
    atualizarContador();
    atualizarAcesso();
} catch (erro) {
    if (mensagem) {
        mensagem.textContent = erro.message;
    } else {
        console.log(erro.message);
    }
}
