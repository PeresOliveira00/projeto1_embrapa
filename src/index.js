import vue from "vue"

const search = JSON.parse(localStorage.getItem('amostras_item')) || [];

export const store = vue.observable({Array: search, minimo: 0, maximo: 100, buscaNome: "", ordem: "crescente"})