<template>
<div>
  <ul class="list-group list-group-flush" >
  <div v-for = "(item, index) in listaAmostras" v-bind:key = "item.id">  
  <h5>ID: {{ item.id }}</h5>
    <li class="list-group-item"><strong>Produtor: </strong>{{ item.produtor }}</li>
    <li class="list-group-item"><strong>Umidade: </strong>{{ item.umidade }} </li>
    <li class="list-group-item"><strong>Impurezas: </strong>{{ item.impureza }} </li>
    <li class="list-group-item"><strong>Ardidos: </strong>{{ item.ardidos }} </li>
    <button type="button" class="btn btn-danger" @click="removerItem(index)">Remover</button>
   </div>
</ul>
</div>
</template>

<script>
import {store} from '../index.js'

export default {
    name: 'RemoveList',

    data(){
        return{}
    },
    
    computed: {
       listaAmostras() {
        return store.Array
       },
    },

    methods: {
        removerItem(index){
            this.listaAmostras.splice(index, 1)
            localStorage.setItem('amostras_item', JSON.stringify(this.listaAmostras))
        }
    }

}
</script>

<style>

</style>