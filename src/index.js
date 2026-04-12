import Vue from "vue"

const search = JSON.parse(localStorage.getItem('amostras_item')) || [];
const filtrosGuardados = JSON.parse(localStorage.getItem('filtros')) || [];

export const store = Vue.observable({Array: search, minimo: filtrosGuardados.minimo || 0, maximo: filtrosGuardados.maximo || 100, buscaNome: filtrosGuardados.buscaNome || "", ordem: filtrosGuardados.ordem || "crescente"})

export const filtrosSalvos = () => {
    const dados_salvos = JSON.stringify({
        minimo: store.minimo,
        maximo: store.maximo,
        buscaNome: store.buscaNome,
        ordem: store.ordem
    })

    localStorage.setItem('filtros', dados_salvos)
}