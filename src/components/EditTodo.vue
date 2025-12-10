<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center
           bg-black/40 dark:bg-black/60 backdrop-blur-sm"
    @click.self="close"
  >
    <div
      class="w-[380px] rounded-2xl p-6
             bg-white dark:bg-gray-800
             text-gray-900 dark:text-gray-100
             shadow-xl"
    >
      <h2 class="mb-4 text-lg font-semibold">
        Edit Kegiatan
      </h2>

      <form @submit.prevent="saveEdit" class="space-y-3">

        <!-- KATEGORI -->
        <div>
          <label class="text-sm font-medium dark:text-gray-200">
            Kategori
          </label>
          <select
            v-model="form.category"
            required
            class="mt-1 w-full rounded-lg px-3 py-2 text-sm
                   bg-gray-200 dark:bg-gray-700
                   text-gray-900 dark:text-white
                   border border-gray-300 dark:border-gray-600"
          >
            <option value="Kuliah">Kuliah</option>
            <option value="Organisasi">Organisasi</option>
            <option value="Kerja">Kerja</option>
          </select>
        </div>

        <!-- PRIORITAS -->
        <div>
          <label class="text-sm font-medium dark:text-gray-200">
            Prioritas
          </label>
          <select
            v-model="form.priority"
            required
            class="mt-1 w-full rounded-lg px-3 py-2 text-sm
                   bg-gray-200 dark:bg-gray-700
                   text-gray-900 dark:text-white
                   border border-gray-300 dark:border-gray-600"
          >
            <option value="Penting">Penting</option>
            <option value="Prioritas">Prioritas</option>
            <option value="Deadline">Deadline</option>
          </select>
        </div>

        <!-- DEADLINE -->
        <div>
          <label class="text-sm font-medium dark:text-gray-200">
            Deadline
          </label>
          <input
            type="date"
            v-model="form.deadline"
            class="mt-1 w-full rounded-lg px-3 py-2 text-sm
                   bg-gray-200 dark:bg-gray-700
                   text-gray-900 dark:text-white
                   border border-gray-300 dark:border-gray-600"
          />
        </div>

        <!-- ACTION -->
        <div class="mt-5 flex justify-end gap-3">
          <button
            type="button"
            @click="close"
            class="rounded-lg bg-gray-300 px-4 py-2 text-sm font-medium
                   hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500"
          >
            Batal
          </button>

          <button
            type="submit"
            class="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium
                   text-white hover:bg-blue-600"
          >
            Simpan
          </button>
        </div>

      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "EditTodo",
  props: {
    todo: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      form: {
        category: "",
        priority: "",
        deadline: ""
      }
    };
  },
  mounted() {
    if (this.todo) {
      this.form = {
        category: this.todo.category ?? "",
        priority: this.todo.priority ?? "",
        deadline: this.todo.deadline ?? ""
      };
    }
  },
  methods: {
    close() {
      this.$emit("close");
    },
    saveEdit() {
      const updated = {
        ...this.todo,
        ...this.form
      };
      this.$emit("save", updated);
      this.close();
    }
  }
};
</script>
