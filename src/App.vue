<template>
  <div :class="['layout', { 'dark-mode': isDark }]">
    <Header :isDark="isDark" @toggleDark="toggleDark" />

    <main class="main">
      <RouterView />
    </main>

    <Footer />
  </div>
</template>

<script>
import Header from "./components/Header.vue";
import Footer from "./components/Footer.vue";

export default {
  components: { Header, Footer },

  data() {
    return {
      isDark: false
    };
  },

  methods: {
    toggleDark() {
      this.isDark = !this.isDark;
    }
  }
};
</script>

<style>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f9fafb;
  color: #111;
}


.dark-mode {
  background: #111827 !important;
  color: #f3f4f6 !important;
}

.dark-mode * {
  color: #f3f4f6 !important;
}


.dark-mode input,
.dark-mode textarea,
.dark-mode select {
  background: #1f2937 !important;
  border-color: #374151 !important;
  color: #f3f4f6 !important;
}

.dark-mode input::placeholder,
.dark-mode textarea::placeholder {
  color: #9ca3af !important;
}

/* Header */
.dark-mode .header {
  background: #0f172a !important;
}

.dark-mode .menu .link {
  color: #e5e7eb !important;
}


.dark-mode .item,
.dark-mode .card {
  background: #1f2937 !important;
  border-color: #374151 !important;
  color: #e5e7eb !important;
}

/* Footer */
.dark-mode footer {
  background: #1f2937 !important;
  color: #e5e7eb !important;
}
</style>
