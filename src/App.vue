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

function removeTodo(id: number) {
  todos.value = todos.value.filter((todo) => todo.id !== id)
}
</script>

<template>
  <p v-if="errorMessage">{{ errorMessage }}</p>
  <input v-model="newTodo" placeholder="Daily Leetcode exercise" />
  <button @click="addTodo">Add Todo</button>
  <ul>
    <li v-for="todo in todos" :key="todo.id">
      <input type="checkbox" v-model="todo.done" />
      {{ todo.text }}
      <button @click="removeTodo(todo.id)">Remove Todo</button>
    </li>
  </ul>
</template>
<style scoped></style>
