<template>
 <ul>
    <li v-for="item in list" v-bind:key = "item.id">
       {{ item.id }} : {{ item.produtor }} - {{ item.umidade }} - {{ item.impureza }} - {{ item.ardidos }} 
    </li>
  </ul>
    <div>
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