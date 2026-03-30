<template>
  <div class="card" style="width: 18rem;">
  <div class="card-header">
    Amostras
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">{{ card.produtor }}</li>
    <li class="list-group-item">{{card.umidade}}</li>
    <li class="list-group-item">{{card.qualidade}}</li>
  </ul>
</div>
</template>

<script>
export default {
    name: 'SampleCard',

    props: {
        card: Object
    }

}
</script>

<style>

</style>