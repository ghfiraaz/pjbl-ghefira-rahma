<template>
  <div class="container">
    <h2 class="title">Input Kegiatan Baru</h2>

    <!-- NOTIFIKASI SUKSES -->
    <div v-if="showNotif" class="notif">
      <span class="emoji">✅</span> Kegiatan berhasil ditambahkan
    </div>

    <div class="card">

      <!-- DESKRIPSI -->
      <textarea 
        v-model="task"
        placeholder="Deskripsi kegiatan..."
        class="input area"
      ></textarea>

      <!-- PRIORITAS -->
      <select v-model="priority" class="input">
        <option disabled value="">Pilih Prioritas</option>
        <option>Prioritas</option>
        <option>Penting</option>
        <option>Deadline</option>
      </select>

      <!-- KATEGORI -->
      <select v-model="category" class="input">
        <option disabled value="">Kategori</option>
        <option>Kuliah</option>
        <option>Organisasi</option>
        <option>Kerja</option>
      </select>

      <!-- DEADLINE -->
      <input v-model="deadline" type="date" class="input" />

      <!-- BUTTON -->
      <button class="btn" @click="addTask">Tambah Kegiatan</button>
    </div>
  </div>
</template>

<script>
import { mapActions } from "pinia";
import { useTodos } from "@/stores/todos";

export default {
  data() {
    return {
      task: "",
      priority: "",
      category: "",
      deadline: "",
      showNotif: false
    };
  },

  methods: {
    ...mapActions(useTodos, ["storeTodo"]),

    addTask() {
      if (!this.task || !this.priority || !this.category) {
        alert("Semua field wajib diisi!");
        return;
      }

      this.storeTodo({
        task: this.task,
        category: this.category,
        priority: this.priority,
        deadline: this.deadline
      });

      this.task = "";
      this.priority = "";
      this.category = "";
      this.deadline = "";

      this.showNotif = true;
      setTimeout(() => {
        this.showNotif = false;
        this.$router.push("/");
      }, 2500);
    }
  }
};
</script>

<style scoped>
/* Layout utama */
.container {
  padding: 45px 50px;
  max-width: 900px;
  margin: auto;
}

.title {
  font-size: 28px;
  margin-bottom: 25px;
  font-weight: 700;
  color: #2c3e50;
}

/* CARD modern */
.card {
  background: white;
  padding: 28px;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  border: 1px solid #f1f1f1;
}

/* Input modern */
.input {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #dcdcdc;
  background: #fafafa;
  font-size: 15px;
  transition: 0.2s ease-in-out;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.25);
  background: white;
}

.area {
  grid-column: span 2;
  height: 120px;
  resize: none;
}

/* Tombol */
.btn {
  padding: 14px;
  grid-column: span 2;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 14px;
  font-size: 17px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s;
}

.btn:hover {
  background: #2563eb;
  box-shadow: 0 4px 15px rgba(37,99,235,0.35);
}

/* Notifikasi */
.notif {
  background: #d1fae5;
  color: #065f46;
  padding: 13px 18px;
  border-radius: 12px;
  margin-bottom: 20px;
  text-align: center;
  font-weight: 600;
  display: flex;
  justify-content: center;
  gap: 8px;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  animation: fadeIn 0.3s ease-in-out;
}

.emoji {
  font-size: 20px;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
