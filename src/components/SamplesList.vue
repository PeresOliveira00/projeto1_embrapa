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
    <FiltroOrdem />
    <FiltroResete />
    </div>
</template>
<script>
import {amostras} from '../samples.js'
import {store} from '../index.js'
import SampleCard from './SampleCard.vue'
import FiltroUmidade from './FiltroUmidade.vue'
import FiltroProdutor from './FiltroProdutor.vue'
import FiltroOrdem from './FiltroOrdem.vue'
import FiltroResete from './FiltroResete.vue'

export default {
    name: 'SamplesList',

    data() {
        return{
            store: store
        }
    },

    computed: {
        listaFiltrada(){
            const lista = amostras.filter((item) => {
                return item.umidade >= this.store.minimo && item.umidade <= this.store.maximo && 
                item.produtor.toLowerCase().includes(this.store.buscaNome.toLowerCase())
            })
            return lista.sort((a, b) => {
                if (this.store.ordem === 'crescente') {
                   return a.umidade - b.umidade
                }else {
                    return b.umidade - a.umidade
                }
            })
        }

    },

    components: {
        SampleCard,
        FiltroUmidade,
        FiltroProdutor,
        FiltroOrdem,
        FiltroResete
    }

}
</script>

<style>

</style>