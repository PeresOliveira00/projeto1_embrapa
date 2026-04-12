<template>
    <div class="card col-md-3" style="width: 18rem;">
    <div class="card-body">
      <h5 class="card-title">{{ card.produtor }}</h5>
      <p class="card-text">Cálculo de qualidade de amostras.</p>
    </div>
    <ul class="list-group list-group-flush">
      <li class="list-group-item"><strong>Umidade: </strong>{{ card.umidade }}</li>
      <li class="list-group-item"><strong>Qualidade: </strong>{{ calculo(card.umidade) }}</li>
      <a href="#" class="btn btn-primary" @click="addToAnalysis(card)">Adicionar</a>
    </ul>
  </div>
</template>

<script>
import {calculo} from '../qualityRules'
import {store} from '../index'

export default {
    name: 'SampleCard',

    props: {
        card: Object
    },

    methods: {
      calculo: calculo,      
      addToAnalysis(itemAdd) {
        store.Array.push(itemAdd)
        localStorage.setItem('amostras_item', JSON.stringify(store.Array))
      }
    }

}
</script>
