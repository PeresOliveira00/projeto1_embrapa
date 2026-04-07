<template>
<div class="amostras_css">
 <ul v-for="item in listaFiltrada" v-bind:key = "item.id">
       <h5>ID: {{ item.id }}</h5>
       <li><strong>Produtor: </strong> {{ item.produtor }}</li>
       <li><strong>Umidade: </strong>{{ item.umidade }}</li>
       <li><strong>Impureza: </strong>{{ item.impureza }}</li>
       <li><strong>Ardidos: </strong>{{ item.ardidos }}</li>
  </ul>
    <SampleCard v-for="item in listaFiltrada" v-bind:key = "item.id" :card="item"/>
    <FiltroUmidade />
    <FiltroProdutor />
    </div>
</template>
<script>
import {amostras} from '../samples.js'
import {store} from '../index.js'
import SampleCard from './SampleCard.vue'
import FiltroUmidade from './FiltroUmidade.vue'
import FiltroProdutor from './FiltroProdutor.vue'


export default {
    name: 'SamplesList',

    data() {
        return{
            list: amostras,
        }
    },

    computed: {
        listaFiltrada(){
            return amostras.filter((item) => {
                return item.umidade >= store.minimo && item.umidade <= store.maximo && item.produtor.toLowerCase().includes(store.buscaNome.toLowerCase())
            })
        }
    },

    components: {
        SampleCard,
        FiltroUmidade,
        FiltroProdutor
    }

}
</script>

<style>

</style>