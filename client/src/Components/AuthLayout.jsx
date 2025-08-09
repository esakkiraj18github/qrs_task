export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center p-4 text-white">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3), transparent 40%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.2), transparent 40%), radial-gradient(circle at 30% 80%, rgba(255,255,255,0.2), transparent 40%)' }} />
      <div className="absolute top-4 inset-x-0 flex items-center justify-center">
        {/* <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 shadow">
          <span className="text-lg font-semibold tracking-wide">QRS Tasks</span>
        </div> */}
      </div>
      {children}
    </div>
  )
}
