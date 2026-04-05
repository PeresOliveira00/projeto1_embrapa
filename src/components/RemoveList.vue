<template>
<div>
  <ul class="list-group list-group-flush" >
  <div v-for = "(item, index) in listaAmostras" v-bind:key = "item.id">  
  <h5>ID: {{ item.id }}</h5> 
    <li class="list-group-item"><strong>Produtor: </strong>{{ item.produtor }} <button type="button" class="btn btn-danger" @click="removerItem(index)">Remover</button></li>
    <li class="list-group-item"><strong>Umidade: </strong>{{ item.umidade }} <button type="button" class="btn btn-danger">Remover</button></li>
    <li class="list-group-item"><strong>Impurezas: </strong>{{ item.impureza }} <button type="button" class="btn btn-danger">Remover</button></li>
    <li class="list-group-item"><strong>Ardidos: </strong>{{ item.ardidos }} <button type="button" class="btn btn-danger">Remover</button></li>
   </div>
</ul>
</div>
</template>

<script>
import {store} from '../index.js'

export default {
    name: 'RemoveList',

    data(){
        return{
            listaAmostras: store.Array
        }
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