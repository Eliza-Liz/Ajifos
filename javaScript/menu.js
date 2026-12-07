function abrirBarra() {
    const barra = document.getElementById("barra");
    barra.classList.toggle("ativa");
}

const modalRegistro = document.getElementById("modalRegistro");

const abrirRegistro = document.getElementById("abrirRegistro");

const fecharRegistro = document.getElementById("fecharRegistro");

abrirRegistro.addEventListener("click", () => {
    modalRegistro.showModal();
});

fecharRegistro.addEventListener("click", () => {
    modalRegistro.close();
});

