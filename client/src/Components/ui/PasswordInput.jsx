import { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'

export default function PasswordInput({ className = '', inputClassName = '', placeholder = '••••••••', ...props }) {
  const [visible, setVisible] = useState(false)
  return (
    <div className={`relative ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
        <Lock size={18} />
      </div>
      <input
        type={visible ? 'text' : 'password'}
        className={`w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder-gray-400 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 pl-10 pr-10 ${inputClassName}`}
        placeholder={placeholder}
        {...props}
      />
      <button type="button" onClick={() => setVisible((v) => !v)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700">
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
} 