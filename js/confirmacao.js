const confMedico = document.getElementById("confMedico");
const confData = document.getElementById("confData");
const confHora = document.getElementById("confHora");
const confLocal = document.getElementById("confLocal");

const botaoReagendar = document.getElementById("botaoReagendar");
const botaoCancelar = document.getElementById("botaoCancelar");
const areaReagendar = document.getElementById("areaReagendar");
const novaData = document.getElementById("novaData");
const novaHora = document.getElementById("novaHora");
const salvarReagendamento = document.getElementById("salvarReagendamento");

let consultaAtual = JSON.parse(localStorage.getItem("consultaAtual"));

if (consultaAtual) {
    confMedico.textContent = consultaAtual.medico;
    confData.textContent = consultaAtual.data;
    confHora.textContent = consultaAtual.hora;
    confLocal.textContent = consultaAtual.local || "Não definido";
} else {
    alert("Nenhuma consulta selecionada!");
    window.location.href = "consultas.html";
}

botaoReagendar.addEventListener("click", function () {
    areaReagendar.style.display = "block";
});

salvarReagendamento.addEventListener("click", function () {
    consultaAtual.data = novaData.value || consultaAtual.data;
    consultaAtual.hora = novaHora.value || consultaAtual.hora;

    let consultas = JSON.parse(localStorage.getItem("consultas")) || [];
    const index = consultas.findIndex(c =>
        c.email === consultaAtual.email &&
        c.medico === consultaAtual.medico &&
        c.data === confData.textContent &&
        c.hora === confHora.textContent
    );

    if (index !== -1) {
        consultas[index] = consultaAtual;
        localStorage.setItem("consultas", JSON.stringify(consultas));
        alert("Consulta atualizada com sucesso!");
        window.location.href = "consultas.html";
    }
});

botaoCancelar.addEventListener("click", function () {
    if (confirm("Deseja realmente cancelar esta consulta?")) {
        let consultas = JSON.parse(localStorage.getItem("consultas")) || [];
        consultas = consultas.filter(c => !(c.email === consultaAtual.email && c.medico === consultaAtual.medico && c.data === consultaAtual.data && c.hora === consultaAtual.hora));
        localStorage.setItem("consultas", JSON.stringify(consultas));
        alert("Consulta cancelada!");
        window.location.href = "consultas.html";
    }
});
