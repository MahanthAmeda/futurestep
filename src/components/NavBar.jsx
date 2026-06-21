import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <header className="bg-white dark:bg-gray-800 border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-semibold">FutureStep</div>
        <nav className="space-x-4">
          <Link to="/" className="text-sm text-gray-700 dark:text-gray-200 hover:underline">Home</Link>
          <Link to="/profile" className="text-sm text-gray-700 dark:text-gray-200 hover:underline">Profile</Link>
          <Link to="/career-goal" className="text-sm text-gray-700 dark:text-gray-200 hover:underline">Career Goal</Link>
          <Link to="/skills" className="text-sm text-gray-700 dark:text-gray-200 hover:underline">Skills</Link>
          <Link to="/experience" className="text-sm text-gray-700 dark:text-gray-200 hover:underline">Experience</Link>
          <Link to="/dashboard" className="text-sm text-gray-700 dark:text-gray-200 hover:underline">Dashboard</Link>
        </nav>
      </div>
    </header>
  )
}
