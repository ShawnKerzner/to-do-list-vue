import { ref, computed } from 'vue'

interface Todo {
  id: number
  text: string
  done: boolean
}

type Filter = 'all' | 'active' | 'done'

export function useTodos() {
  const newTodo = ref<string>('')
  const errorMessage = ref<string>('')

  let counter: number = 2

  const todos = ref<Todo[]>([
    { id: 1, text: 'Buy Milk', done: true },
    { id: 2, text: 'Workout', done: false },
  ])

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

  return { newTodo, errorMessage, filter, visibleTodos, addTodo, removeTodo }
}
