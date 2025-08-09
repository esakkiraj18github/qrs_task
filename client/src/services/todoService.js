import apiClient from './apiClient'

export async function listTodos(params = {}) {
  const { data } = await apiClient.get('/todos', { params })
  return data
}

export async function createTodo(payload) {
  const { data } = await apiClient.post('/todos', payload)
  return data
}

export async function updateTodo(todoId, payload) {
  const { data } = await apiClient.put(`/todos/${todoId}`, payload)
  return data
}

export async function toggleTodo(todoId, completed) {
  const { data } = await apiClient.put(`/todos/${todoId}`, { completed })
  return data
}

export async function deleteTodo(todoId) {
  const { data } = await apiClient.delete(`/todos/${todoId}`)
  return data
}

export async function getTodoStats(range = '7d') {
  const { data } = await apiClient.get('/todos/stats', { params: { range } })
  return data
} 