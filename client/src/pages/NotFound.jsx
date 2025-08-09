import { Link } from 'react-router-dom'
import Layout from '../Components/Layout'

export default function NotFound() {
  return (
    <Layout>
      <div className="text-center py-24">
        <h1 className="text-3xl font-semibold">404 - Not Found</h1>
        <p className="mt-2 text-gray-600">The page you are looking for does not exist.</p>
        <Link className="mt-6 inline-block text-blue-600 hover:underline" to="/">Go Home</Link>
      </div>
    </Layout>
  )
} 