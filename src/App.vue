<script setup lang="ts">
import { useTodos } from './composables/useTodos'

const { newTodo, errorMessage, filter, visibleTodos, addTodo, removeTodo } = useTodos()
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
