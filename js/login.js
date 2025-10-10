const formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailLogin = document.getElementById("emailLogin").value;
    const senhaLogin = document.getElementById("senhaLogin").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuarios.find(u => u.email === emailLogin && u.senha === senhaLogin);

    if (usuarioEncontrado) {
        localStorage.setItem("usuarioAtual", JSON.stringify(usuarioEncontrado));
        alert("Login realizado com sucesso!");
        window.location.href = "consultas.html";
    } else {
        alert("E-mail ou senha incorretos!");
    }
});