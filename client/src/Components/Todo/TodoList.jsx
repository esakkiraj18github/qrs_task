import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { useTodos } from '../../hooks/useTodos'
import TodoItem from './TodoItem'

export default function TodoList() {
  const { todos, loading, error } = useTodos()

  function onDragEnd(result) {
    const { source, destination } = result
    if (!destination) return
    if (source.index === destination.index) return
  }

  if (loading) return <p className="text-gray-600">Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>
  if (!todos.length) return <p className="text-gray-600">No todos yet. Create your first task on the left.</p>

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm text-gray-600">
        <p>Total: {todos.length}</p>
      </div>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="todo-list">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-3">
              {todos.map((todo, index) => (
                <Draggable key={todo._id || index} draggableId={String(todo._id || index)} index={index}>
                  {(dragProvided, snapshot) => (
                    <TodoItem todo={todo} index={index} provided={dragProvided} snapshot={snapshot} />
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  )
} 