const form = document.getElementById("formPeca");
const lista = document.getElementById("listaPecas");
const pesquisa = document.getElementById("pesquisa");

const marca = document.getElementById("marca");
const modeloVeiculo = document.getElementById("modeloVeiculo");
const ano = document.getElementById("ano");
const armazem = document.getElementById("armazem");
const nomePeca = document.getElementById("nomePeca");
const observacoes = document.getElementById("observacoes");

let pecas = JSON.parse(localStorage.getItem("pecas")) || [];
let indiceEdicao = null;

mostrarPecas();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const peca = {
        id: indiceEdicao !== null ? pecas[indiceEdicao].id : Date.now(),
        marca: marca.value,
        modeloVeiculo: modeloVeiculo.value,
        ano: ano.value,
        armazem: armazem.value,
        nomePeca: nomePeca.value,
        observacoes: observacoes.value
    };

    if (indiceEdicao !== null) {
        pecas[indiceEdicao] = peca;
        indiceEdicao = null;
    } else {
        pecas.push(peca);
    }

    salvar();
    form.reset();
});

function mostrarPecas(listaFiltrada = pecas) {
    lista.innerHTML = "";

    listaFiltrada.forEach(p => {
        lista.innerHTML += `
        <tr>
            <td>${p.marca}</td>
            <td>${p.modeloVeiculo}</td>
            <td>${p.ano}</td>
            <td>Armazém ${p.armazem}</td>
            <td>${p.nomePeca}</td>
            <td>${p.observacoes || ""}</td>
            <td class="acoes">
                <button type="button" onclick="editarPeca(${p.id})">Editar</button>
                <button type="button" onclick="excluirPeca(${p.id})">Excluir</button>
            </td>
        </tr>`;
    });
}

function editarPeca(id) {
    const index = pecas.findIndex(p => p.id === id);
    const p = pecas[index];

    marca.value = p.marca;
    modeloVeiculo.value = p.modeloVeiculo;
    ano.value = p.ano;
    armazem.value = p.armazem;
    nomePeca.value = p.nomePeca;
    observacoes.value = p.observacoes;

    indiceEdicao = index;
}

function excluirPeca(id) {
    const index = pecas.findIndex(p => p.id === id);

    if (confirm("Deseja excluir esta peça?")) {
        pecas.splice(index, 1);
        salvar();
    }
}

pesquisa.addEventListener("input", function () {
    const texto = this.value.toLowerCase();
    const filtradas = pecas.filter(p =>
        Object.values(p).join(" ").toLowerCase().includes(texto)
    );
    mostrarPecas(filtradas);
});

function salvar() {
    localStorage.setItem("pecas", JSON.stringify(pecas));
    mostrarPecas();
}

function exportarPDF() {
    const body = document.body;
    const elemento = document.querySelector(".container");

    // Ativa modo PDF
    body.classList.add("pdf-export");

    const opcoes = {
        margin: 10,
        filename: "pecas.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
            scale: 3,       // 🔥 deixa maior e nítido
            useCORS: true
        },
        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        }
    };

    html2pdf()
        .set(opcoes)
        .from(elemento)
        .save()
        .then(() => {
            // Desativa modo PDF depois de gerar
            body.classList.remove("pdf-export");
        });
}
    html2pdf().set(opcoes).from(elemento).save();

