<template>
<div class="amostras_css">
 <ul v-for="item in list" v-bind:key = "item.id">
       <h5>ID: {{ item.id }}</h5>
       <li><strong>Produtor: </strong> {{ item.produtor }}</li>
       <li><strong>Umidade: </strong>{{ item.umidade }}</li>
       <li><strong>Impureza: </strong>{{ item.impureza }}</li>
       <li><strong>Ardidos: </strong>{{ item.ardidos }}</li>
  </ul>
    <SampleCard v-for="item in list" v-bind:key = "item.id" :card="item"/>
    </div>
</template>
<script>
import {amostras} from '../samples.js'
import SampleCard from './SampleCard.vue';


export default {
    name: 'SamplesList',

    data() {
        return{
            list: amostras
        }
    },

    components: {
        SampleCard
    }

}
</script>

<style>

</style>