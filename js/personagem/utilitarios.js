// Cálculos comuns, dados e escape de HTML.

export function calcularModificador(valorAtributo) {
    return Math.floor((Number(valorAtributo) - 10) / 2);
}

export function calcularSalvaguarda(valorAtributo, proficiente, valorBonusProficiencia) {
    const modificador = calcularModificador(valorAtributo);
    if (proficiente) {
        return modificador + Number(valorBonusProficiencia || 0);
    }
    return modificador;
}

export function formatarBonus(valor) {
    const numero = Number(valor || 0);
    if (numero >= 0) {
        return `+${numero}`;
    }
    return `${numero}`;
}

export function rolarDado(faces) {
    return Math.floor(Math.random() * faces) + 1;
}

export function escaparHtml(valor) {
    if (valor === null || valor === undefined) {
        return "";
    }
    return String(valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
