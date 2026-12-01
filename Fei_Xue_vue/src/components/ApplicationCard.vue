<template>
  <article class="card" :class="[application.status.toLowerCase(), { overdue: isOverdue }]">
    <div class="top">
      <div>
        <h3>{{ application.title }}</h3>
        <p class="company">{{ application.company }}<span v-if="application.location"> - {{ application.location }}</span></p>
      </div>
      <span class="badge" :class="application.status.toLowerCase()">{{ application.status }}</span>
    </div>

    <dl>
      <div>
        <dt>Applied</dt>
        <dd>{{ formatDate(application.appliedDate) }}</dd>
      </div>
      <div>
        <dt>Follow-up</dt>
        <dd :class="{ late: isOverdue }">
          {{ application.followUpDate ? formatDate(application.followUpDate) : 'Not set' }}
          <strong v-if="isOverdue">(overdue)</strong>
        </dd>
      </div>
    </dl>

    <p v-if="application.notes" class="notes">{{ application.notes }}</p>
    <a v-if="application.link" :href="application.link" target="_blank" rel="noopener">View job posting</a>

    <div class="actions">
      <select :value="application.status" @change="changeStatus($event.target.value)" aria-label="Change status">
        <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
      </select>
      <button class="btn" @click="$emit('edit', application)">Edit</button>
      <button class="btn danger" @click="$emit('delete', application)">Delete</button>
    </div>
  </article>
</template>

<script>
export default {
  name: 'ApplicationCard',
  props: { application: { type: Object, required: true } },
  emits: ['edit', 'delete', 'status-change'],
  data() {
    return { statuses: ['Applied', 'Interview', 'Offer', 'Rejected'] };
  },
  computed: {
    isOverdue() {
      const active = this.application.status === 'Applied' || this.application.status === 'Interview';
      return active && !!this.application.followUpDate && new Date(this.application.followUpDate) < new Date();
    }
  },
  methods: {
    formatDate(value) {
      return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
    },
    changeStatus(status) {
      this.$emit('status-change', { id: this.application._id, status });
    }
  }
};
</script>

<style scoped>
.card { background: var(--card); border: 1px solid var(--border); border-left: 5px solid var(--border); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
.card.applied { border-left-color: var(--applied); }
.card.interview { border-left-color: var(--interview); }
.card.offer { border-left-color: var(--offer); }
.card.rejected { border-left-color: var(--rejected); }
.card.overdue { background: #fff8f0; }
.top { display: flex; justify-content: space-between; gap: 10px; align-items: flex-start; }
h3 { margin: 0 0 2px; font-size: 1.05rem; }
.company { margin: 0; color: var(--muted); font-size: 0.92rem; }
.badge { padding: 3px 10px; border-radius: 999px; color: #fff; font-size: 0.78rem; white-space: nowrap; }
.badge.applied { background: var(--applied); }
.badge.interview { background: var(--interview); }
.badge.offer { background: var(--offer); }
.badge.rejected { background: var(--rejected); }
dl { display: flex; gap: 24px; margin: 0; flex-wrap: wrap; }
dt { font-size: 0.78rem; color: var(--muted); }
dd { margin: 0; font-size: 0.92rem; }
dd.late { color: var(--rejected); }
.notes { margin: 0; font-size: 0.9rem; background: #f7f8fc; padding: 8px 10px; border-radius: 8px; }
a { color: var(--primary); font-size: 0.9rem; }
.actions { display: flex; gap: 8px; margin-top: auto; flex-wrap: wrap; }
select { padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; background: #fff; flex: 1 1 120px; }
</style>
