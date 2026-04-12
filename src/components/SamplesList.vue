<template>
<div>

<div class="fazendas">
    <div class="container py-4">
            <div class="row justify-content-center g-5 mb-1">
                <ul class="list-group col-md-3" v-for="item in listaFiltrada" v-bind:key = "'lista' + item.id">
                <h5>ID: {{ item.id }}</h5>  
                <li class="list-group-item active" aria-current="true"><strong> {{ item.produtor }}</strong></li>
                <li class="list-group-item"><strong>Umidade: </strong> {{ item.umidade }}</li>
                <li class="list-group-item"><strong>Impureza: </strong>{{ item.impureza }}</li>
                <li class="list-group-item"><strong>Ardidos: </strong>{{ item.ardidos }}</li>
                </ul>
            </div>
            <div class="row justify-content-center g-5 mt-2 gap-1">
                <SampleCard v-for="item in listaFiltrada" v-bind:key = "item.id" :card="item"/>
            </div>
    </div>
</div>
<br>



<div class="filtros">
<div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
    Filtros
  </button>
  <ul class="dropdown-menu">
    <li class="dropdown-item"><FiltroUmidade /></li>
    <li class="dropdown-item"><FiltroProdutor /></li>
    <li class="dropdown-item"><FiltroOrdem /></li>
    <li class="dropdown-item"><FiltroResete /></li>
  </ul>
</div>
</div>
      
</div>
</template>


<script>
import {amostras} from '../samples.js'
import {store, filtrosSalvos} from '../index.js'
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

    watch: {
        'store.minimo'(){
            filtrosSalvos()
        },
        'store.maximo'(){
            filtrosSalvos()
        },
        'store.buscaNome'(){
            filtrosSalvos()
        },
        'store.ordem'(){
            filtrosSalvos()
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
.fazendas{
    display: flex;
    position: relative;
    top: 5%;
}

.filtros{
    display: flex;
    position: relative;
    bottom: 41.5rem;
    margin-left: 90%;
}
</style>