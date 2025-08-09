export default function Input({ icon: Icon, className = '', inputClassName = '', ...props }) {
  return (
    <div className={`relative ${className}`}>
      {Icon ? (
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
          <Icon size={18} />
        </div>
      ) : null}
      <input
        className={`w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder-gray-400 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${Icon ? 'pl-10' : ''} ${inputClassName}`}
        {...props}
      />
    </div>
  )
} 