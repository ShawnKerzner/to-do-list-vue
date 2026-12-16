<script setup lang="ts">
import { ref, computed } from 'vue'

const newTodo = ref<string>('')
const errorMessage = ref<string>('')

let counter: number = 2

interface Todo {
  id: number
  text: string
  done: boolean
}

const todos = ref<Todo[]>([
  { id: 1, text: 'Buy Milk', done: true },
  { id: 2, text: 'Workout', done: false },
])

type Filter = 'all' | 'active' | 'done'

const filter = ref<Filter>('active')

function addTodo() {
  if (newTodo.value === '') {
    errorMessage.value = 'Input must contain a task'
    return
  } else {
    errorMessage.value = ''
  }
  counter += 1
  const newTodoObject: Todo = {
    id: counter,
    text: newTodo.value,
    done: false,
  }
  todos.value.push(newTodoObject)
  newTodo.value = ''
}

function removeTodo(id: number) {
  todos.value = todos.value.filter((todo) => todo.id !== id)
}

const visibleTodos = computed(() => {
  if (filter.value === 'all') {
    return todos.value
  } else if (filter.value === 'active') {
    return todos.value.filter((todo) => todo.done === false)
  } else {
    return todos.value.filter((todo) => todo.done === true)
  }
})
</script>

<template>
  <p v-if="errorMessage">{{ errorMessage }}</p>
  <input v-model="newTodo" placeholder="Daily Leetcode exercise" />
  <button @click="filter = 'all'">All</button>
  <button @click="filter = 'active'">Active</button>
  <button @click="filter = 'done'">Done</button>
  <button @click="addTodo">Add Todo</button>
  <ul>
    <li v-for="todo in visibleTodos" :key="todo.id">
      <input type="checkbox" v-model="todo.done" />
      {{ todo.text }}
      <button @click="removeTodo(todo.id)">Remove Todo</button>
    </li>
  </ul>
</template>
<style scoped></style>
