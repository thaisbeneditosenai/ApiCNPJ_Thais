const btnpesquisarCnpj = document.getElementById("btnpesquisar");
const btnlimparCnpj = document.getElementById("btnlimpar");
const resultadoCnpj = document.getElementById("resultado");

btnpesquisarCnpj.addEventListener("click", event => {
    event.preventDefault();
    const cnpjInput = document.getElementById("cnpjInput");
    const valorCnpj = cnpjInput.value.trim().replace(/\D/g, "");

    if (valorCnpj === "") {
        alert("Por favor, insira um CNPJ existente.");
        return;
    }

    const url = `https://publica.cnpj.ws/cnpj/${valorCnpj}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("CNPJ inválido, não encontrado ou limite atingido");
            }
            return response.json();
        })
        .then(data => {
            atribuirCampos(data);
        })
        .catch(erro => {
            console.error("Erro ao buscar o CNPJ", erro);
            alert("Erro ao buscar CNPJ! Aguarde alguns segundos e tente novamente.");
        });
});

function atribuirCampos(data) {
    document.querySelector("#nomeEmpresa").value = data.razao_social || "";
    document.querySelector("#nomeFantasia").value = data.estabelecimento?.nome_fantasia || "Não possui";
    document.querySelector("#tipo").value = data.estabelecimento?.tipo || "";
    document.querySelector("#dataAbertura").value = data.estabelecimento?.data_inicio_atividade || "";
    document.querySelector("#naturezaJuri").value = data.natureza_juridica?.descricao || "";
}

btnlimparCnpj.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#cnpjInput").value = "";
    document.querySelector("#nomeEmpresa").value = "";
    document.querySelector("#nomeFantasia").value = "";
    document.querySelector("#tipo").value = "";
    document.querySelector("#dataAbertura").value = "";
    document.querySelector("#naturezaJuri").value = "";
});