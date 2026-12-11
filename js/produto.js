// liga os tooltips (o bootstrap não faz isso sozinho)
const elementosTooltip = document.querySelectorAll('[data-bs-toggle="tooltip"]');
elementosTooltip.forEach(function (el) {
    new bootstrap.Tooltip(el);
});

// quantidade: o número escolhido aparece no botão e no modal
const botaoQuantidade = document.getElementById("botaoQuantidade");
const modalQuantidade = document.getElementById("modalQuantidade");

document.querySelectorAll(".dropdown-quantidade .dropdown-item").forEach(function (item) {
    item.addEventListener("click", function (evento) {
        evento.preventDefault();
        botaoQuantidade.textContent = item.textContent;
        modalQuantidade.textContent = item.textContent;
    });
});