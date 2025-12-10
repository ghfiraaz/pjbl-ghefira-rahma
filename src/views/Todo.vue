<template>
  <div class="container">
    <h2 class="title">Daftar Kegiatan</h2>

    <!-- NOTIFIKASI -->
    <div v-if="notif" class="notif">{{ notif }}</div>

    <!-- KATEGORI: PENTING -->
    <div v-if="pentingList.length">
      <h3 class="sub-title red">🔴 Kegiatan Penting</h3>
      <ul class="list">
        <li v-for="t in pentingList" :key="t.id" class="item">
          <div class="left">
            <input 
              type="checkbox"
              :checked="t.completed"
              @change="markDone(t.id)"
            />

            <div>
              <p class="task">{{ t.task }}</p>
              <span class="meta">
                {{ t.priority }} • {{ t.category }} • {{ formatDate(t.deadline) }}
              </span>
            </div>
          </div>

          <div style="display:flex;gap:10px;">
            <button class="delete-btn" @click="deleteTask(t.id)">Hapus</button>

            <!-- ➕ TAMBAHAN EDIT BUTTON -->
            <button class="delete-btn" style="background:#3b82f6" @click="openEdit(t)">
              Edit
            </button>
          </div>
        </li>
      </ul>
    </div>

    <!-- KATEGORI: DEADLINE -->
    <div v-if="deadlineList.length">
      <h3 class="sub-title yellow">🟡 Kegiatan Deadline</h3>
      <ul class="list">
        <li v-for="t in deadlineList" :key="t.id" class="item">
          <div class="left">
            <input 
              type="checkbox"
              :checked="t.completed"
              @change="markDone(t.id)"
            />

            <div>
              <p class="task">{{ t.task }}</p>
              <span class="meta">
                {{ t.priority }} • {{ t.category }} • {{ formatDate(t.deadline) }}
              </span>
            </div>
          </div>

          <div style="display:flex;gap:10px;">
            <button class="delete-btn" @click="deleteTask(t.id)">Hapus</button>

            <!-- EDIT -->
            <button class="delete-btn" style="background:#3b82f6" @click="openEdit(t)">
              Edit
            </button>
          </div>
        </li>
      </ul>
    </div>

    <!-- KATEGORI: PRIORITAS -->
    <div v-if="prioritasList.length">
      <h3 class="sub-title blue">🔵 Kegiatan Prioritas</h3>
      <ul class="list">
        <li v-for="t in prioritasList" :key="t.id" class="item">
          <div class="left">
            <input 
              type="checkbox"
              :checked="t.completed"
              @change="markDone(t.id)"
            />

            <div>
              <p class="task">{{ t.task }}</p>
              <span class="meta">
                {{ t.priority }} • {{ t.category }} • {{ formatDate(t.deadline) }}
              </span>
            </div>
          </div>

          <div style="display:flex;gap:10px;">
            <button class="delete-btn" @click="deleteTask(t.id)">Hapus</button>

            <!-- EDIT -->
            <button class="delete-btn" style="background:#3b82f6" @click="openEdit(t)">
              Edit
            </button>
          </div>
        </li>
      </ul>
    </div>


    <p v-if="pendingTodos.length === 0" class="empty">
      Tidak ada kegiatan yang harus dikerjakan ✅
    </p>


    <div v-if="showEdit" class="modal">
      <div class="modal-content">
        <h3>Edit Kegiatan</h3>

        <label>Nama Kegiatan</label>
        <input v-model="editData.task" type="text">

<label>Kategori</label>
<select v-model="editData.category">
  <option value="Kuliah">Kuliah</option>
  <option value="Organisasi">Organisasi</option>
  <option value="Kerja">Kerja</option>
</select>

<label>Prioritas</label>
<select v-model="editData.priority">
  <option value="Penting">Penting</option>
  <option value="Prioritas">Prioritas</option>
  <option value="Deadline">Deadline</option>
</select>

        <label>Deadline</label>
        <input v-model="editData.deadline" type="date">

        <div style="margin-top:18px; display:flex; justify-content: space-between;">
          <button class="delete-btn" @click="showEdit=false">Batal</button>
          <button class="delete-btn" style="background:#10b981" @click="saveEdit">
            Simpan
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from "pinia";
import { useTodos } from "@/stores/todos";

export default {
  data() {
    return {
      notif: "",

      // ➕ TAMBAHAN EDIT
      showEdit: false,
      editData: {
        id: null,
        task: "",
        category: "",
        priority: "",
        deadline: ""
      }
    };
  },

  computed: {
    ...mapState(useTodos, ["pendingTodos"]),

    pentingList() {
      return this.pendingTodos.filter(t => t.priority === "Penting");
    },
    deadlineList() {
      return this.pendingTodos.filter(t => t.priority === "Deadline");
    },
    prioritasList() {
      return this.pendingTodos.filter(t => t.priority === "Prioritas");
    }
  },

  methods: {
    ...mapActions(useTodos, ["updateTodo", "destroyTodo", "updateTodoEdit"]), // ➕ ACTION EDIT

    showNotif(msg) {
      this.notif = msg;
      setTimeout(() => (this.notif = ""), 2000);
    },

    markDone(id) {
      this.updateTodo(id);
      this.showNotif("Selamat! Kegiatan telah selesai 🎉");
    },

    deleteTask(id) {
      this.destroyTodo(id);
      this.showNotif("Kegiatan berhasil dihapus 🗑️");
    },

    formatDate(date) {
      if (!date) return "";
      return new Date(date).toLocaleDateString("id-ID");
    },

    // ➕ OPEN EDIT POPUP
    openEdit(t) {
      this.editData = { ...t };
      this.showEdit = true;
    },

    // ➕ SIMPAN EDIT
    saveEdit() {
      this.updateTodoEdit(this.editData);
      this.showEdit = false;
      this.showNotif("Kegiatan berhasil diedit ✏️");
    }
  }
};
</script>

<style scoped>
.container {
  padding: 40px;
  max-width: 800px;
  margin: auto;
  font-family: "Inter", sans-serif;
}

.title {
  font-size: 30px;
  font-weight: 800;
  text-align: center;
  margin-bottom: 30px;
}

.sub-title {
  margin: 22px 0 12px;
  font-size: 20px;
  font-weight: 700;
  padding-left: 6px;
  border-left: 4px solid;
}
.red { color: #d6394c; border-color: #d6394c; }
.yellow { color: #d6a100; border-color: #d6a100; }
.blue { color: #2a6fe9; border-color: #2a6fe9; }

.list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item {
  background: #ffffff;
  padding: 18px 20px;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: 0.25s ease;
  border: 1px solid #f0f0f0;
}

.item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.10);
}

.left {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

input[type="checkbox"] {
  width: 20px;
  height: 20px;
  border: 2px solid #9ca3af;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s ease;
  appearance: none;
  background-color: white;
}

input[type="checkbox"]:checked {
  background-color: #4ade80;
  border-color: #4ade80;
  background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='white' d='M6.173 11.414L2.76 8l-1.06 1.06L6.173 13.536 14.3 5.41 13.24 4.35z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

.task {
  font-size: 17px;
  font-weight: 700;
  margin: 0 0 4px;
}

.meta {
  font-size: 13px;
  color: #6b7280;
}

.delete-btn {
  background: #ef4444;
  color: white;
  padding: 9px 18px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: 0.2s ease;
}

.delete-btn:hover {
  background: #dc2626;
  transform: scale(1.05);
}

.notif {
  background: #4ade80;
  color: white;
  padding: 14px 20px;
  margin-bottom: 20px;
  border-radius: 10px;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  animation: fadeSlide 0.35s ease;
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);
}

.empty {
  margin-top: 40px;
  text-align: center;
  font-size: 17px;
  opacity: 0.6;
}

@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display:flex;
  justify-content:center;
  align-items:center;
  z-index:1000;
}

.modal-content {
  background:white;
  padding: 25px;
  border-radius: 14px;
  width: 350px;
  display:flex;
  flex-direction:column;
  gap:10px;
}

.modal-content select {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  outline: none;
}

.modal-content select:focus {
  border-color: #3b82f6;
}
</style>
