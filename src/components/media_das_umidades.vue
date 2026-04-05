<template>
  <h1>{{ media }}</h1>
</template>

<script>
import {store} from '../index.js'


export default {
    name: 'media_das_umidades',

    computed: {
        
        listaAmostras(){
            return store.Array
        },

         media() {
        if (this.listaAmostras.length === 0) return 0
        let soma = 0
        this.listaAmostras.forEach(item => {
            soma += Number(item.umidade)            
        });
        let mediaUmidade = soma / this.listaAmostras.length

        return mediaUmidade
       }
    }


}
</script>

<style>

</style>