<template>
  <div v-if="applications.length === 0" class="message info">
    No applications found. Add one with the "New application" button or change the filters.
  </div>
  <section v-else class="list">
    <ApplicationCard
      v-for="item in applications"
      :key="item._id"
      :application="item"
      @edit="$emit('edit', $event)"
      @delete="$emit('delete', $event)"
      @status-change="$emit('status-change', $event)"
    />
  </section>
</template>

<script>
import ApplicationCard from './ApplicationCard.vue';

export default {
  name: 'ApplicationList',
  components: { ApplicationCard },
  props: { applications: { type: Array, required: true } },
  emits: ['edit', 'delete', 'status-change']
};
</script>

<style scoped>
.list { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
</style>
