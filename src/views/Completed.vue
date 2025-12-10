<template>
  <div class="container">
    <h2 class="title">Tugas Yang Sudah Selesai ✅</h2>

    <p v-if="completedTodos.length === 0" class="empty">
      Belum ada yang selesai 🙃
    </p>

    <!-- ✅ GRID CARD -->
    <div v-else class="grid">
      <div v-for="t in completedTodos" :key="t.id" class="card">
        <div class="icon">✅</div>

        <div class="content">
          <p class="task">{{ t.task }}</p>
          <span class="meta">
            {{ t.priority }} • {{ t.category }} • {{ formatDate(t.deadline) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "pinia";
import { useTodos } from "@/stores/todos";

export default {
  computed: {
    // ✅ AMBIL DATA SELESAI DARI PINIA (GETTERS)
    ...mapState(useTodos, ["completedTodos"])
  },

  methods: {
    formatDate(date) {
      if (!date) return "";
      const d = new Date(date);
      return d.toLocaleDateString("id-ID");
    }
  }
};
</script>

<style scoped>
/* Container & typography */
.container {
  padding: 32px;
  max-width: 980px;
  margin: 0 auto;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI",
    Roboto, "Helvetica Neue", Arial;
  color: #0f172a;
}

.title {
  font-size: 26px;
  font-weight: 800;
  margin-bottom: 18px;
  text-align: center;
  letter-spacing: -0.3px;
  color: #0b2540;
}

.empty {
  font-size: 17px;
  opacity: 0.75;
  text-align: center;
  margin-top: 36px;
  color: #475569;
}

/* Grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
  margin-top: 22px;
}

/* Card */
.card {
  background: linear-gradient(180deg, #f8fffb 0%, #ffffff 100%);
  padding: 16px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  border: 1px solid rgba(15, 23, 42, 0.04);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.10);
}

/* Icon in circle */
.icon {
  width: 52px;
  height: 52px;
  min-width: 52px;
  border-radius: 12px;
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
  display: grid;
  place-items: center;
  font-size: 20px;
  box-shadow: 0 6px 14px rgba(16, 185, 129, 0.18);
}

/* Content */
.content {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.task {
  margin: 0;
  font-size: 16.5px;
  font-weight: 700;
  color: #04263a;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Meta text (muted) */
.meta {
  font-size: 13px;
  color: #64748b;
  background: rgba(99, 102, 241, 0.04);
  padding: 6px 10px;
  border-radius: 999px;
  width: fit-content;
}

/* Responsive tweaks */
@media (max-width: 560px) {
  .card {
    padding: 14px;
  }
  .icon {
    width: 46px;
    height: 46px;
    font-size: 18px;
  }
  .task {
    font-size: 15.5px;
  }
}
</style>
