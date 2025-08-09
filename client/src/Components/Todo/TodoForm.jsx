import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useTodos } from '../../hooks/useTodos'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { Calendar, Tag } from 'lucide-react'

const schema = yup.object({
  title: yup.string().min(2, 'Min 2 characters').required('Title is required'),
  description: yup.string().max(500, 'Max 500 characters').nullable().optional(),
  priority: yup.string().oneOf(['low', 'medium', 'high']).default('medium'),
  dueDate: yup.date().nullable().optional(),
})

export default function TodoForm({ initial = null, onSaved }) {
  const { addTodo, editTodo } = useTodos()

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: initial?.title || '',
      description: initial?.description || '',
      priority: initial?.priority || 'medium',
      dueDate: initial?.dueDate ? initial.dueDate.slice(0, 10) : '',
    },
  })

  useEffect(() => {
    reset({
      title: initial?.title || '',
      description: initial?.description || '',
      priority: initial?.priority || 'medium',
      dueDate: initial?.dueDate ? initial.dueDate.slice(0, 10) : '',
    })
  }, [initial, reset])

  async function onSubmit(values) {
    const payload = { ...values }
    if (!payload.dueDate) delete payload.dueDate
    if (initial?._id) {
      await editTodo(initial._id, payload)
    } else {
      await addTodo(payload)
    }
    reset({ title: '', description: '', priority: 'medium', dueDate: '' })
    onSaved?.()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <Input {...register('title')} placeholder="e.g., Prepare monthly report" />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea rows={3} className="mt-1 w-full rounded-md border px-3 py-2" {...register('description')} />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium">Priority</label>
          <div className="flex items-center gap-2">
            <select className="w-full rounded-md border px-3 py-2" {...register('priority')}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <Tag size={18} className="text-gray-400" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Due Date</label>
          <Input type="date" icon={Calendar} {...register('dueDate')} />
        </div>
      </div>
      <Button disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : initial?._id ? 'Update' : 'Add Todo'}
      </Button>
    </form>
  )
} 