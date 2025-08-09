export default function Button({ children, className = '', variant = 'primary', size = 'md', leftIcon: Icon, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed'
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-5 py-2.5 text-lg',
  }
  const variants = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-600',
    accent: 'bg-pink-600 text-white hover:bg-pink-700 focus:ring-pink-600',
    secondary: 'bg-violet-600 text-white hover:bg-violet-700 focus:ring-violet-600',
    outline: 'border border-gray-300 text-gray-800 hover:bg-gray-50 focus:ring-gray-300',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
  }
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {Icon ? <Icon size={16} className="mr-2" /> : null}
      {children}
    </button>
  )
} 