<template>
  <div class="card" style="width: 18rem; margin: 10px;">
    <div class="card-header">
      Amostras
    </div>
    <ul class="list-group list-group-flush">
      <li class="list-group-item">Produtor: {{ card.produtor }}</li>
      <li class="list-group-item">Umidade: {{ card.umidade }}%</li>
      <li class="list-group-item">Qualidade: {{ card.qualidade }}</li>
      <li class="list-group-item"><strong>Status: {{ calculo(card.umidade) }}</strong></li>
    </ul>
  </div>
</template>

<script>
import {calculo} from '../qualityRules'

export default {
    name: 'SampleCard',

    props: {
        card: Object
    },

    methods: {
      calculo: calculo
    }

}
</script>

<style>
.card {
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
</style>