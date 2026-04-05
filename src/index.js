import vue from "vue"

const search = JSON.parse(localStorage.getItem('amostras_item')) || [];

export const store = vue.observable({Array: search})
