import { defineStore } from "pinia";

export const useTodos = defineStore("useTodos", {

  state: () => ({
    nextId: 0,
    todos: []
  }),

  getters: {
    pendingTodos: (state) => {
      return state.todos.filter(todo => !todo.completed);
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.completed);
    }
  },

  actions: {

    // Create
    storeTodo(payload) {
      this.todos.push({
        id: this.nextId++,
        task: payload.task,
        category: payload.category,
        priority: payload.priority,
        deadline: payload.deadline,
        completed: false
      });
    },

    // UPDATE status completed only
    updateTodo(id) {
      const idx = this.todos.findIndex(t => t.id === id);
      if (idx !== -1) {
        this.todos[idx].completed = true;
      }
    },

    // FULL EDIT (task, category, priority, deadline)
    editTodo(id, payload) {
      const idx = this.todos.findIndex(t => t.id === id);
      if (idx !== -1) {
        this.todos[idx].task = payload.task;
        this.todos[idx].category = payload.category;
        this.todos[idx].priority = payload.priority;
        this.todos[idx].deadline = payload.deadline;
      }
    },

    // ⚡️⚡️ DITAMBAHKAN: UPDATE LENGKAP (dipanggil langsung dari saveEdit)
    updateTodoEdit(data) {
      const index = this.todos.findIndex(t => t.id === data.id);
      if (index !== -1) {
        this.todos[index] = { ...data };
      }
    },

    // Delete
    destroyTodo(id) {
      const idx = this.todos.findIndex(t => t.id === id);
      if (idx !== -1) {
        this.todos.splice(idx, 1);
      }
    }
  }
});
