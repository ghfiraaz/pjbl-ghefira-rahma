<template>
  <header class="header">
    <h1 class="logo">My List</h1>

    <nav class="menu">
      <RouterLink to="/input" class="link">Input</RouterLink>
      <RouterLink to="/" class="link">Todo</RouterLink>
      <RouterLink to="/completed" class="link">Completed</RouterLink>
    </nav>

    <!-- 🌙 Tombol Dark Mode -->
    <button class="dark-btn" @click="$emit('toggleDark')">
      {{ isDark ? "☀️" : "🌙" }}
    </button>
  </header>
</template>

<script>
export default {
  props: {
    isDark: Boolean
  }
}
</script>

<style scoped>
.header {
  background: #168821;
  color: white;
  padding: 18px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 28px;
  font-weight: 700;
}

.menu .link {
  margin-left: 25px;
  font-size: 18px;
  color: white;
  text-decoration: none;
}

.link.router-link-active {
  text-decoration: underline;
  font-weight: bold;
}

/* 🌙 Tombol Dark Mode */
.dark-btn {
  margin-left: 25px;
  background: transparent;
  border: 2px solid white;
  color: white;
  font-size: 18px;
  padding: 5px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.25s ease;
}

.dark-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
