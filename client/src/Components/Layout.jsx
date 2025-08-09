export default function Layout({ children }) {
  return (
    <div className="min-h-screen relative bg-gradient-to-br from-indigo-50 via-white to-pink-50 text-gray-900 font-sans">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl animate-pulse" />
      </div>
      <main className="w-full px-4 sm:px-6 lg:px-8 py-4">
        {children}
      </main>
    </div>
  )
}