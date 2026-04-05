<template>
    <div>
    <SamplesList />
    <RemoveList />
    </div>
</template>

<script>
import SamplesList from './components/SamplesList.vue';
import RemoveList from './components/RemoveList.vue';

export default{
    name: 'App',
    components: {
        SamplesList,
        RemoveList
    }
   
    }

</script>