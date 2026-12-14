<script setup lang="ts">
import { ref } from 'vue'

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
</script>

<template>
  <p v-if="errorMessage">{{ errorMessage }}</p>
  <input v-model="newTodo" placeholder="Daily Leetcode exercise" />
  <button @click="addTodo">Add Todo</button>
  <ul>
    <li v-for="todo in todos" :key="todo.id">{{ todo.text }}</li>
  </ul>
</template>
<style scoped></style>
