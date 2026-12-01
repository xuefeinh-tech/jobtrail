<template>
  <div class="page">
    <AppHeader :total="stats.total" @add="openForm()" />

    <main class="content">
      <StatsPanel :stats="stats" @filter-status="setStatusFilter" />

      <ApplicationForm
        v-if="showForm"
        :application="editing"
        :saving="saving"
        @save="saveApplication"
        @cancel="closeForm"
      />

      <FilterBar v-model:filters="filters" />

      <div v-if="actionError" class="message error">
        <span>{{ actionError }}</span>
        <button class="btn" @click="actionError = ''">Dismiss</button>
      </div>

      <div v-if="loading" class="message info">Loading applications...</div>

      <div v-else-if="error" class="message error">
        <span>{{ error }}</span>
        <button class="btn" @click="loadAll">Try again</button>
      </div>

      <ApplicationList
        v-else
        :applications="applications"
        @edit="openForm"
        @delete="removeApplication"
        @status-change="changeStatus"
      />
    </main>
  </div>
</template>

<script>
import AppHeader from './components/AppHeader.vue';
import StatsPanel from './components/StatsPanel.vue';
import FilterBar from './components/FilterBar.vue';
import ApplicationForm from './components/ApplicationForm.vue';
import ApplicationList from './components/ApplicationList.vue';
import * as api from './api';

export default {
  name: 'App',
  components: { AppHeader, StatsPanel, FilterBar, ApplicationForm, ApplicationList },
  data() {
    return {
      applications: [],
      stats: { total: 0, byStatus: { Applied: 0, Interview: 0, Offer: 0, Rejected: 0 }, overdue: 0 },
      filters: { q: '', status: '', sort: 'appliedDate', order: 'desc' },
      loading: true,
      error: '',
      actionError: '',
      showForm: false,
      editing: null,
      saving: false,
      searchTimer: null
    };
  },
  watch: {
    filters: {
      deep: true,
      handler() {
        clearTimeout(this.searchTimer);
        this.searchTimer = setTimeout(this.loadApplications, 250);
      }
    }
  },
  created() {
    this.loadAll();
  },
  methods: {
    async loadApplications() {
      this.loading = true;
      this.error = '';
      try {
        this.applications = await api.getApplications(this.filters);
      } catch (err) {
        this.error = 'Could not load applications. ' + err.message;
      } finally {
        this.loading = false;
      }
    },
    async loadStats() {
      try {
        this.stats = await api.getStats();
      } catch (err) {
        this.actionError = 'Could not load the summary. ' + err.message;
      }
    },
    async loadAll() {
      await Promise.all([this.loadApplications(), this.loadStats()]);
    },
    async refreshAfterChange() {
      await Promise.all([this.loadApplications(), this.loadStats()]);
    },
    setStatusFilter(status) {
      this.filters = { ...this.filters, status: this.filters.status === status ? '' : status };
    },
    openForm(application = null) {
      this.editing = application;
      this.showForm = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    closeForm() {
      this.showForm = false;
      this.editing = null;
    },
    async saveApplication(data) {
      this.saving = true;
      this.actionError = '';
      try {
        if (this.editing) {
          await api.updateApplication(this.editing._id, data);
        } else {
          await api.createApplication(data);
        }
        this.closeForm();
        await this.refreshAfterChange();
      } catch (err) {
        this.actionError = 'Could not save the application. ' + err.message;
      } finally {
        this.saving = false;
      }
    },
    async changeStatus({ id, status }) {
      this.actionError = '';
      try {
        await api.updateStatus(id, status);
        await this.refreshAfterChange();
      } catch (err) {
        this.actionError = 'Could not update the status. ' + err.message;
      }
    },
    async removeApplication(application) {
      if (!window.confirm('Delete the application to ' + application.company + '?')) return;
      this.actionError = '';
      try {
        await api.deleteApplication(application._id);
        await this.refreshAfterChange();
      } catch (err) {
        this.actionError = 'Could not delete the application. ' + err.message;
      }
    }
  }
};
</script>

<style scoped>
.page { min-height: 100vh; }
.content { max-width: 1100px; margin: 0 auto; padding: 0 16px 48px; }
</style>
