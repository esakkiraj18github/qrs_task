import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../Components/AuthLayout'
import Input from '../Components/ui/Input'
import PasswordInput from '../Components/ui/PasswordInput'
import Button from '../Components/ui/Button'
import { Mail, User, Phone } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Modal from '../Components/ui/Modal'

const schema = yup.object({
  name: yup.string().min(2, 'Min 2 characters').required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().matches(/^\+?[0-9]{7,14}$/, 'Enter a valid phone number').required('Phone is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required('Confirm your password'),
  terms: yup.boolean().oneOf([true], 'Please accept terms to continue'),
})

export default function Register() {
  const { register: registerUser, isAuthenticated, loading, error } = useAuth()
  const [serverError, setServerError] = useState('')
  const [openSuccess, setOpenSuccess] = useState(false)
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { terms: false },
  })

  async function onSubmit(values) {
    setServerError('')
    const result = await registerUser({ name: values.name, email: values.email, password: values.password, phone: values.phone })
    if (result.meta.requestStatus === 'fulfilled') {
      setOpenSuccess(true)
    }
  }

  useEffect(() => {
    if (!openSuccess) return
    const id = setTimeout(() => {
      setOpenSuccess(false)
      navigate('/login')
    }, 1500)
    return () => clearTimeout(id)
  }, [openSuccess, navigate])

  return (
    <AuthLayout>
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-xl shadow-xl overflow-hidden">

        {/* Left side - Animated Welcome Section */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex-col justify-center items-center p-10 animate-fadeIn">
          <h2 className="text-3xl font-bold mb-4">Welcome to Our Platform!</h2>
          <p className="text-lg opacity-90">
            Join us today and explore amazing features designed just for you.
          </p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4205/4205906.png"
            alt="Register illustration"
            className="w-64 h-64 mt-8 animate-bounce-slow"
          />
        </div>

        {/* Right side - Your existing form */}
        <div className="w-full md:w-1/2 p-6">
          <h1 className="text-2xl font-semibold mb-1 text-blue-600 text-center pb-4">Registration</h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input icon={User} placeholder="Enter your name" inputClassName="rounded-md" {...register('name')} />
            {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
            <Input type="email" icon={Mail} placeholder="Enter your email" inputClassName="rounded-md" {...register('email')} />
            {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            <Input type="tel" icon={Phone} placeholder="Enter your phone" inputClassName="rounded-md" {...register('phone')} />
            {errors.phone && <p className="text-sm text-red-600">{errors.phone.message}</p>}
            <PasswordInput placeholder="Create password" inputClassName="rounded-md" {...register('password')} />
            {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
            <PasswordInput placeholder="Confirm password" inputClassName="rounded-md" {...register('confirmPassword')} />
            {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>}
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" {...register('terms')} />
              I accept all terms & conditions
            </label>
            {errors.terms && <p className="text-sm text-red-600">{errors.terms.message}</p>}
            {(serverError || error) && <p className="text-sm text-red-600">{serverError || error}</p>}
            <Button disabled={loading} variant="primary" className="w-full">Register Now</Button>
          </form>
          <p className="mt-4 text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-indigo-600 hover:underline">Login now</Link>
          </p>
        </div>
      </div>

      <Modal open={openSuccess} onClose={() => setOpenSuccess(false)} autoCloseMs={1500} type="success">
        <h3 className="text-lg font-semibold text-green-600">Registration successful!</h3>
        <p className="text-sm text-gray-600">Redirecting to login...</p>
      </Modal>
    </AuthLayout>
  )
}
