<template>
  <div class="umidade">
   <label for="minimo">Mínimo</label>
   <input type="number" v-model.number="store.minimo">
   <label for="minimo">Máximo</label>
   <input type="number" v-model.number="store.maximo">
  </div>
</template>

<script>
import {store} from '../index.js'

export default {
  name: 'FiltroUmidade',

  data() {
    return{
      store: store
    }
  }
}
</script>

<style>
.umidade{
  display: flex;
  gap: 5px;
}

</style>