const domain = "http://localhost:8080";
const adminUser = { username: "admin", password: "1234", role: "admin" };

let users = JSON.parse(localStorage.getItem("users")) || {};

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

function login() {
    const username = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;
    const msg = document.getElementById("loginMsg");

    let loginDTO = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value,
    }


    let usuarioDTO = {
        nome: document.getElementById("loginNome").value,
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value,
        nascimento: document.getElementById("loginNascimento").value
    }

    // if (username === adminUser.username && password === adminUser.password) {
    //     localStorage.setItem("loggedUser", username);
    //     localStorage.setItem("role", "admin");
    //     msg.innerText = "Bem-vindo ADMIN!";
    //     msg.style.color = "red";
    //     window.location.href = "admin.html";
    //     return;
    // }
    //
    // if (!users[username]) {
    //     msg.innerText = "Usuário não existe!";
    //     msg.style.color = "darkred";
    //     return;
    // }
    //
    // if (users[username].password === password) {
    //     localStorage.setItem("loggedUser", username);
    //     localStorage.setItem("role", "user");
    //     msg.innerText = "Login de usuário bem-sucedido!";
    //     msg.style.color = "green";
    //     window.location.href = "usuario.html";
    // } else {
    //     msg.innerText = "Senha incorreta!";
    //     msg.style.color = "darkred";
    // }
}

function register() {
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;
    const msg = document.getElementById("regMsg");

    if (users[username] || username === adminUser.username) {
        msg.innerText = "Usuário já existe!";
        msg.style.color = "darkred";
        return;
    }

    if (username.trim() === "" || password.trim() === "") {
        msg.innerText = "Preencha todos os campos!";
        msg.style.color = "darkred";
        return;
    }

    users[username] = { password, role: "user" };
    saveUsers();

    msg.innerText = "Registro realizado com sucesso!";
    msg.style.color = "green";

    setTimeout(() => {
        showLogin();
    }, 1500);
}

function showRegister() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "block";
}

function showLogin() {
    document.getElementById("registerBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
}

fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    })
})
    .then(response => response.text())
    .then(tipo => {
        if (tipo === "admin") {
            window.location.href = "admin.html";
        } else if (tipo === "usuario") {
            window.location.href = "usuario.html";
        } else {
            alert("Login inválido!");
        }
    });
