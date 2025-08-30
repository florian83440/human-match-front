<script setup>
import Navbar from './components/Navbar.vue'
// import Sidebar from './components/Sidebar.vue'
</script>

<template>
  <div class="app-layout">
    <Navbar />
    <div class="main">
<!--      <Sidebar />-->
      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<style>
.app-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

/* Push content below the navbar (adjust height if navbar taller) */
.main {
  display: flex;
  flex: 1;
  padding-top: 48px; /* navbar height */
}

.content {
  flex: 1;
  overflow-y: auto;
}
</style>
