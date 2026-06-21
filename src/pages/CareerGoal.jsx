import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCareerGoal, saveCareerGoal } from '../utils/storage'

const OPTIONS = [
  'Software Engineer',
  'AI Engineer',
  'Full Stack Developer',
  'Data Analyst',
  'Cybersecurity Engineer',
]

export default function CareerGoal() {
  const navigate = useNavigate()
  const [goal, setGoal] = useState('')

  useEffect(() => {
    const stored = getCareerGoal()
    if (stored) setGoal(stored)
  }, [])

  function handleSave() {
    saveCareerGoal(goal)
    navigate('/skills')
  }

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded shadow">
      <h2 className="text-2xl font-medium mb-4">Choose Career Goal</h2>
      <div className="space-y-3">
        {OPTIONS.map((opt) => (
          <label key={opt} className="flex items-center gap-3 p-3 border rounded cursor-pointer bg-gray-50 dark:bg-gray-900">
            <input type="radio" name="goal" value={opt} checked={goal === opt} onChange={() => setGoal(opt)} />
            <div>
              <div className="font-medium">{opt}</div>
            </div>
          </label>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={!goal}>Save</button>
        <button onClick={() => navigate('/profile')} className="px-4 py-2 border rounded">Back</button>
      </div>
    </div>
  )
}
