<template>
  <section class="stats">
    <button
      v-for="status in statuses"
      :key="status"
      class="stat"
      :class="status.toLowerCase()"
      @click="$emit('filter-status', status)"
    >
      <span class="number">{{ stats.byStatus[status] || 0 }}</span>
      <span class="label">{{ status }}</span>
    </button>
    <div class="stat overdue" :class="{ alert: stats.overdue > 0 }">
      <span class="number">{{ stats.overdue }}</span>
      <span class="label">Follow-up overdue</span>
    </div>
  </section>
</template>

<script>
export default {
  name: 'StatsPanel',
  props: { stats: { type: Object, required: true } },
  emits: ['filter-status'],
  data() {
    return { statuses: ['Applied', 'Interview', 'Offer', 'Rejected'] };
  }
};
</script>

<style scoped>
.stats { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-bottom: 20px; }
.stat { background: var(--card); border: 1px solid var(--border); border-top: 4px solid var(--border); border-radius: 10px; padding: 14px; display: flex; flex-direction: column; align-items: flex-start; cursor: pointer; text-align: left; }
.stat.overdue { cursor: default; }
.number { font-size: 1.8rem; font-weight: bold; }
.label { color: var(--muted); font-size: 0.9rem; }
.applied { border-top-color: var(--applied); }
.interview { border-top-color: var(--interview); }
.offer { border-top-color: var(--offer); }
.rejected { border-top-color: var(--rejected); }
.overdue.alert { border-top-color: var(--rejected); background: #fff5f5; }
.overdue.alert .number { color: var(--rejected); }
@media (max-width: 800px) { .stats { grid-template-columns: repeat(2, 1fr); } }
</style>
