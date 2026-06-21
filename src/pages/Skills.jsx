import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSkills, saveSkills } from '../utils/storage'

const SKILLS = [
  'Java',
  'Python',
  'DSA',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'SQL',
  'React',
  'Node.js',
  'Machine Learning',
]

const LEVELS = ['Not Started', 'Beginner', 'Intermediate', 'Confident']

export default function Skills() {
  const navigate = useNavigate()
  const [data, setData] = useState({})

  useEffect(() => {
    const stored = getSkills() || {}
    setData(stored)
  }, [])

  function setLevel(skill, level) {
    setData((d) => ({ ...d, [skill]: level }))
  }

  function handleSave() {
    saveSkills(data)
    navigate('/experience')
  }

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h2 className="text-2xl font-medium mb-4">Skills Assessment</h2>
      <div className="space-y-3">
        {SKILLS.map((s) => (
          <div key={s} className="p-3 border rounded bg-gray-50 dark:bg-gray-900">
            <div className="flex items-center justify-between">
              <div className="font-medium">{s}</div>
              <div className="flex gap-2">
                {LEVELS.map((l) => (
                  <label key={l} className="inline-flex items-center gap-2">
                    <input type="radio" name={s} value={l} checked={data[s] === l} onChange={() => setLevel(s, l)} />
                    <span className="text-sm">{l}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded">Save & Continue</button>
        <button onClick={() => navigate('/career-goal')} className="px-4 py-2 border rounded">Back</button>
      </div>
    </div>
  )
}
