<template>
  <div>
    <input type="number" v-model.number="store.minimo">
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

</style>