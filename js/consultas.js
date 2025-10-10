const formConsulta = document.getElementById("formConsulta");
const listaConsultasAgendadas = document.getElementById("listaConsultasAgendadas");
const infoUsuario = document.getElementById("infoUsuario");
const botaoSair = document.getElementById("botaoSair");

let usuarioAtual = JSON.parse(localStorage.getItem("usuarioAtual"));
let consultas = JSON.parse(localStorage.getItem("consultas")) || [];

if (!usuarioAtual) {
    alert("Você precisa estar logado!");
    window.location.href = "login.html";
} else {
    infoUsuario.innerHTML = `<p>Olá, ${usuarioAtual.nome}!</p>`;
}

function renderizarConsultas() {
    listaConsultasAgendadas.innerHTML = "";

    const minhasConsultas = consultas.filter(c => c.email === usuarioAtual.email);

    minhasConsultas.forEach((consulta, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${consulta.medico} - ${consulta.data} ${consulta.hora}
            <div>
                <button onclick="editarConsulta(${index})">Editar</button>
                <button onclick="excluirConsulta(${index})">Excluir</button>
            </div>
        `;
        listaConsultasAgendadas.appendChild(li);
    });
}

formConsulta.addEventListener("submit", function (e) {
    e.preventDefault();

    const medico = document.getElementById("medico").value;
    const data = document.getElementById("data").value;
    const hora = document.getElementById("hora").value;

    consultas.push({
        email: usuarioAtual.email,
        medico,
        data,
        hora
    });

    localStorage.setItem("consultas", JSON.stringify(consultas));

    formConsulta.reset();
    renderizarConsultas();
});

window.editarConsulta = function (index) {
    const consulta = consultas[index];
    if (consulta.email !== usuarioAtual.email) return;

    const novoMedico = prompt("Novo médico:", consulta.medico);
    const novaData = prompt("Nova data:", consulta.data);
    const novaHora = prompt("Nova hora:", consulta.hora);

    consulta.medico = novoMedico || consulta.medico;
    consulta.data = novaData || consulta.data;
    consulta.hora = novaHora || consulta.hora;

    localStorage.setItem("consultas", JSON.stringify(consultas));
    renderizarConsultas();
};

window.excluirConsulta = function (index) {
    const consulta = consultas[index];
    if (consulta.email !== usuarioAtual.email) return;

    if (confirm("Deseja realmente excluir esta consulta?")) {
        consultas.splice(index, 1);
        localStorage.setItem("consultas", JSON.stringify(consultas));
        renderizarConsultas();
    }
};

botaoSair.addEventListener("click", function () {
    localStorage.removeItem("usuarioAtual");
    window.location.href = "login.html";
});

renderizarConsultas();