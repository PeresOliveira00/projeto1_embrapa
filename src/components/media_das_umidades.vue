<template>
  <nav class="navbar bg-body-tertiary">
  <div class="container-fluid shadow-sm p-2 mb-3 bg-body-tertiary rounded">
    <span class="navbar-text">
  <h4 style="color: black">Média das Umidades: <span style="color: black;">{{ media }}</span></h4>
    </span>
  </div>
</nav>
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