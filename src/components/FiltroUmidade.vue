<template>
  <div>
    <input type="number" v-model="store.minimo">
    <input type="number" v-model="store.maximo">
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
  },

  methods: {
    max_min() {
      store.minimo(),
      store.maximo()
    }
  }

}
</script>

<style>

</style>