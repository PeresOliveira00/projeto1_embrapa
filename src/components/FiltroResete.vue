<template>
<input class="btn btn-primary" type="reset"  @click="resetar" value="Resetar">
</template>

<script>
import {store} from '../index.js'

export default {
    name: 'FiltroResete',

    data() {
        return{
            store: store
        }
    },

    methods: {
        resetar(){
            this.store.minimo = 0,
            this.store.maximo = 100,
            this.store.buscaNome = "",
            this.store.ordem = 'crescente'
        }
    }

}
</script>

<style>

</style>