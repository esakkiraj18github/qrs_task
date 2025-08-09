import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../Components/AuthLayout'
import Input from '../Components/ui/Input'
import PasswordInput from '../Components/ui/PasswordInput'
import Button from '../Components/ui/Button'
import { Mail } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Modal from '../Components/ui/Modal'

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
})

export default function Login() {
  const { login, isAuthenticated, loading, error } = useAuth()
  const [serverError, setServerError] = useState('')
  const [openSuccess, setOpenSuccess] = useState(false)
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  async function onSubmit(values) {
    setServerError('')
    const result = await login(values)
    if (result.meta.requestStatus === 'fulfilled') setOpenSuccess(true)
  }

  useEffect(() => {
    if (!openSuccess) return
    const id = setTimeout(() => {
      setOpenSuccess(false)
      navigate('/todos')
    }, 1200)
    return () => clearTimeout(id)
  }, [openSuccess, navigate])

  return (
    <AuthLayout>
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-xl shadow-xl overflow-hidden">

        {/* Left side - Animated Welcome Section */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex-col justify-center items-center p-10 animate-fadeIn">
          <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-lg opacity-90">
            Sign in and continue where you left off.
            We’re glad to see you again!
          </p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4205/4205906.png"
            alt="Login illustration"
            className="w-64 h-64 mt-8 animate-bounce-slow"
          />
        </div>

        {/* Right side - Existing Login form */}
        <div className="w-full md:w-1/2 p-6">
          <h1 className="text-2xl font-semibold mb-1 text-blue-600 text-center pb-4">Login</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input type="email" icon={Mail} placeholder="Enter your email" inputClassName="rounded-md" {...register('email')} />
            {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            <PasswordInput placeholder="Create password" inputClassName="rounded-md" {...register('password')} />
            {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
            {(serverError || error) && <p className="text-sm text-red-600">{serverError || error}</p>}
            <Button disabled={loading} variant="primary" className="w-full">Login</Button>
          </form>
          <p className="mt-4 text-sm text-gray-600">
            Don’t have an account? <Link to="/register" className="text-indigo-600 hover:underline">Register now</Link>
          </p>
        </div>
      </div>

      <Modal open={openSuccess} onClose={() => setOpenSuccess(false)} autoCloseMs={1200} type="success">
        <h3 className="text-lg font-semibold text-green-600">Login successful!</h3>
        <p className="text-sm text-gray-600">Opening your dashboard...</p>
      </Modal>

    </AuthLayout>
  )
}
