import { useEffect, useMemo, useState } from 'react'
import { getProfile, getCareerGoal, getSkills, getExperience } from '../utils/storage'
import { computeReadiness, readinessBadge, topSkills, missingSkillsForRole } from '../utils/scoring'

const RESOURCES = {
  DSA: ['Striver A2Z Sheet', 'NeetCode'],
  'Machine Learning': ['Andrew Ng ML Course'],
  React: ['React Official Docs'],
  'Node.js': ['Node.js Official Docs'],
  SQL: ['SQLBolt'],
}

function generate30DayPlan(missing) {
  const weeks = { 'Week 1': [], 'Week 2': [], 'Week 3': [], 'Week 4': [] }
  if (missing.length === 0) {
    weeks['Week 1'].push('Consolidate your knowledge and build a small project')
    return weeks
  }

  missing.forEach((skill, i) => {
    const w1 = `Week ${((i % 4) + 1)}`
    const w2 = `Week ${(((i + 1) % 4) + 1)}`
    weeks[w1].push(`Focus on ${skill}: basics and tutorials`)
    weeks[w2].push(`Practice ${skill}: exercises and small projects`)
  })

  // ensure each week has at least one item
  Object.keys(weeks).forEach((k) => {
    if (weeks[k].length === 0) weeks[k].push('Review fundamentals and practice problems')
  })

  return weeks
}

export default function Dashboard() {
  const [profile, setProfile] = useState(null)
  const [goal, setGoal] = useState(null)
  const [skills, setSkills] = useState({})
  const [experience, setExperience] = useState(null)

  useEffect(() => {
    setProfile(getProfile())
    setGoal(getCareerGoal())
    setSkills(getSkills() || {})
    setExperience(getExperience())
  }, [])

  const { score, details } = useMemo(() => computeReadiness(goal, skills), [goal, skills])
  const badge = useMemo(() => readinessBadge(score), [score])
  const strengths = useMemo(() => topSkills(skills, 3), [skills])
  const missing = useMemo(() => missingSkillsForRole(goal, skills), [goal, skills])
  const plan = useMemo(() => generate30DayPlan(missing), [missing])

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-medium mb-4">Dashboard</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="col-span-1 p-4 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">Career Goal</h3>
          <div className="mt-2">{goal || 'Not set'}</div>
          <div className="mt-4 text-sm text-gray-600 dark:text-gray-300">{profile ? `${profile.fullName} • ${profile.branch} • Year ${profile.year}` : 'Profile not set'}</div>
        </div>

        <div className="col-span-1 p-4 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">Readiness Score</h3>
          <div className="mt-4 text-4xl font-bold">{score}<span className="text-lg">/100</span></div>
          <div className="mt-2 px-2 py-1 inline-block bg-indigo-100 text-indigo-800 rounded">{badge}</div>
        </div>

        <div className="col-span-1 p-4 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">Strengths</h3>
          <ul className="mt-2 space-y-2">
            {strengths.map((s) => (
              <li key={s.skill} className="flex justify-between">
                <span>{s.skill}</span>
                <span className="text-sm text-gray-500">{s.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">Missing / Weak Skills</h3>
          <ul className="mt-2 list-disc list-inside">
            {missing.length === 0 ? <li>None — you're covering role requirements.</li> : missing.map((m) => <li key={m}>{m}</li>)}
          </ul>

          <h4 className="mt-4 font-semibold">Recommended Resources</h4>
          <ul className="mt-2 list-disc list-inside">
            {missing.flatMap((m) => RESOURCES[m] || []).length === 0 && <li>General learning: browse tutorials and docs.</li>}
            {missing.flatMap((m) => RESOURCES[m] || []).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
          <h3 className="font-semibold">30-Day Plan</h3>
          <div className="mt-2 space-y-3">
            {Object.entries(plan).map(([week, items]) => (
              <div key={week}>
                <div className="font-medium">{week}</div>
                <ul className="list-disc list-inside mt-1">
                  {items.map((it, idx) => (
                    <li key={idx}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded shadow">
        <h3 className="font-semibold">Detailed Role Requirements</h3>
        <pre className="mt-2 text-sm bg-gray-50 dark:bg-gray-900 p-3 rounded overflow-auto">{JSON.stringify(details, null, 2)}</pre>
      </div>
    </div>
  )
}
