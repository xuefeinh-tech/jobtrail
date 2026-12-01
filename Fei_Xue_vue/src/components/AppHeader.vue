<template>
  <header class="header">
    <div class="header-inner">
      <div>
        <h1>JobTrail</h1>
        <p>Keep track of every job application in one place</p>
      </div>
      <div class="header-actions">
        <span class="count">{{ total }} application{{ total === 1 ? '' : 's' }}</span>
        <button class="btn primary" @click="$emit('add')">+ New application</button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  props: { total: { type: Number, default: 0 } },
  emits: ['add']
};
</script>

<style scoped>
.header { background: linear-gradient(120deg, #3b5bdb, #5f3dc4); color: #fff; padding: 24px 16px; margin-bottom: 24px; }
.header-inner { max-width: 1100px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
h1 { margin: 0 0 4px; font-size: 1.9rem; }
p { margin: 0; opacity: 0.9; }
.header-actions { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.count { background: rgba(255, 255, 255, 0.18); padding: 6px 12px; border-radius: 999px; font-size: 0.9rem; }
.header .btn.primary { background: #fff; color: #3b5bdb; border-color: #fff; }
.header .btn.primary:hover { background: #eef1f8; }
</style>
