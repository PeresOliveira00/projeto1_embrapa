<template>
  <div class="ordem">
    <p>Ordem</p>
    <select v-model="store.ordem">
      <option value="crescente">Crescente</option>
      <option value="decrescente">Decrescente</option>
    </select>
  </div>
</template>

<script>
import {store} from '../index.js'

export default {
    name: 'FiltroOrdem',

    data() {
      return{
        store: store
      }
    },

    methods: {
      OrdemUmidade(){
        store.ordem()
      }
    }

    

}
</script>

<style>
.ordem {
  display: flex;
  gap: 5px;
}

</style>