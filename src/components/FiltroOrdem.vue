<template>
  <select v-model="store.ordem">
    <option value="crescente">Crescente</option>
    <option value="decrescente">Decrescente</option>
  </select>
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

</style>