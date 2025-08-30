<script setup></script>

<template>
  <aside class="sidebar">
    <ul>
      <li><router-link to="/">🏠 Dashboard</router-link></li>
      <li><router-link to="/profile">👤 Profile</router-link></li>
      <li><router-link to="/settings">⚙️ Settings</router-link></li>
    </ul>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  height: 100vh;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  padding: var(--padding);
}
.sidebar ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sidebar li {
  margin-bottom: 0.75rem;
}
.sidebar a {
  display: block;
  padding: 0.5rem;
  border-radius: var(--radius);
  color: var(--color-text);
  text-decoration: none;
}
.sidebar a:hover {
  background: var(--color-bg);
}
</style>
