<template>
    <div>
    <media_das_umidades />
    <SamplesList />
    <RemoveList />
    </div>
</template>

<script>
import SamplesList from './components/SamplesList.vue';
import RemoveList from './components/RemoveList.vue';
import media_das_umidades from './components/media_das_umidades.vue'

export default{
    name: 'App',
    components: {
        SamplesList,
        RemoveList,
        media_das_umidades
    }
   
    }

</script>