function alternarmenu() {
    document.getElementById('menu').classList.toggle('mostrar');
}

const depoimentos = document.querySelectorAll('.depoimento');
let indice = 0;

function mostrarDepoimento(i) {
    depoimentos.forEach((d, idx) => {
        if (idx === i) {
            d.classList.add('ativo');
        } else {
            d.classList.remove('ativo');
        }
    });
}

function proximo() {
    indice = (indice + 1) % depoimentos.length;
    mostrarDepoimento(indice);
}

function anterior() {
    indice = (indice - 1 + depoimentos.length) % depoimentos.length;
    mostrarDepoimento(indice);
}

mostrarDepoimento(indice);