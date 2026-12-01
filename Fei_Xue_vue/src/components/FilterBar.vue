<template>
  <section class="filters">
    <input
      type="search"
      placeholder="Search by company or job title"
      :value="filters.q"
      @input="update('q', $event.target.value)"
    >
    <select :value="filters.status" @change="update('status', $event.target.value)">
      <option value="">All statuses</option>
      <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
    </select>
    <select :value="filters.sort" @change="update('sort', $event.target.value)">
      <option value="appliedDate">Sort by application date</option>
      <option value="followUpDate">Sort by follow-up date</option>
      <option value="company">Sort by company</option>
    </select>
    <button class="btn" @click="update('order', filters.order === 'asc' ? 'desc' : 'asc')">
      {{ filters.order === 'asc' ? 'Ascending' : 'Descending' }}
    </button>
  </section>
</template>

<script>
export default {
  name: 'FilterBar',
  props: { filters: { type: Object, required: true } },
  emits: ['update:filters'],
  data() {
    return { statuses: ['Applied', 'Interview', 'Offer', 'Rejected'] };
  },
  methods: {
    update(key, value) {
      this.$emit('update:filters', { ...this.filters, [key]: value });
    }
  }
};
</script>

<style scoped>
.filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 16px; }
input, select { padding: 9px 12px; border: 1px solid var(--border); border-radius: 8px; background: #fff; }
input { flex: 1 1 240px; }
select { flex: 0 1 200px; }
@media (max-width: 600px) { select, .btn { flex: 1 1 100%; } }
</style>
