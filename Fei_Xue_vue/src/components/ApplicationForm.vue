<template>
  <form class="form" @submit.prevent="submit">
    <h2>{{ application ? 'Edit application' : 'New application' }}</h2>
    <div class="grid">
      <label>Company *
        <input v-model.trim="form.company" required maxlength="100">
      </label>
      <label>Job title *
        <input v-model.trim="form.title" required maxlength="120">
      </label>
      <label>Location
        <input v-model.trim="form.location">
      </label>
      <label>Application date *
        <input v-model="form.appliedDate" type="date" required>
      </label>
      <label>Status
        <select v-model="form.status">
          <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
        </select>
      </label>
      <label>Follow-up date
        <input v-model="form.followUpDate" type="date">
      </label>
      <label class="wide">Job posting link
        <input v-model.trim="form.link" type="url" placeholder="https://">
      </label>
      <label class="wide">Notes
        <textarea v-model.trim="form.notes" rows="3" maxlength="1000"></textarea>
      </label>
    </div>
    <div class="actions">
      <button type="button" class="btn" @click="$emit('cancel')">Cancel</button>
      <button type="submit" class="btn primary" :disabled="saving">{{ saving ? 'Saving...' : 'Save' }}</button>
    </div>
  </form>
</template>

<script>
function toInputDate(value) {
  return value ? new Date(value).toISOString().slice(0, 10) : '';
}

export default {
  name: 'ApplicationForm',
  props: {
    application: { type: Object, default: null },
    saving: { type: Boolean, default: false }
  },
  emits: ['save', 'cancel'],
  data() {
    const app = this.application;
    return {
      statuses: ['Applied', 'Interview', 'Offer', 'Rejected'],
      form: {
        company: app ? app.company : '',
        title: app ? app.title : '',
        location: app ? app.location : '',
        appliedDate: app ? toInputDate(app.appliedDate) : new Date().toISOString().slice(0, 10),
        status: app ? app.status : 'Applied',
        followUpDate: app ? toInputDate(app.followUpDate) : '',
        link: app ? app.link : '',
        notes: app ? app.notes : ''
      }
    };
  },
  methods: {
    submit() {
      this.$emit('save', { ...this.form });
    }
  }
};
</script>

<style scoped>
.form { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 20px; }
h2 { margin: 0 0 14px; font-size: 1.2rem; }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px 16px; }
label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; color: var(--muted); }
label.wide { grid-column: 1 / -1; }
input, select, textarea { padding: 9px 12px; border: 1px solid var(--border); border-radius: 8px; color: var(--text); background: #fff; }
.actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 14px; }
@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
</style>
