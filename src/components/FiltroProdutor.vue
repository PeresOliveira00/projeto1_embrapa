<template>
  <div>
    <input type="text" v-model="store.buscaNome">
  </div>
</template>

<script>
import {store} from '../index.js'

export default {
    name: 'FiltroProdutor',

    data() {
        return{
            store: store
        }
    }, 

    methods: {
        filtroPesquisa() {
            store.buscaNome()
        }
    }

}
</script>

<style>

</style>