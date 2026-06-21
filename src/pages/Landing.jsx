import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto text-center py-12">
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-semibold">FutureStep</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Know where you stand. Know what to do next.</p>
      </header>

      <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 mb-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="md:flex-1 text-left">
            <h2 className="text-2xl font-medium">Take control of your career journey</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-300">Create your profile, choose a career goal, and get actionable next steps tailored to you.</p>
            <div className="mt-6">
              <button onClick={() => navigate('/profile')} className="inline-flex items-center px-5 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500">
                Get Started
              </button>
            </div>
          </div>
          <div className="hidden md:block md:ml-8 md:w-48">
            <img src="/src/assets/hero.png" alt="Hero" className="w-full rounded" />
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">Personalized Goals</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Set a clear career target and track progress.</p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">Actionable Steps</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Receive next steps tailored to your year and branch.</p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">Track Progress</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Save your profile and goals locally for quick access.</p>
        </div>
      </section>
    </div>
  )
}
