import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProfile, saveProfile } from '../utils/storage'

export default function Profile() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState({ fullName: '', year: '', branch: '' })

  useEffect(() => {
    const stored = getProfile()
    if (stored) setProfile(stored)
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setProfile((p) => ({ ...p, [name]: value }))
  }

  function handleSave() {
    saveProfile(profile)
    navigate('/career-goal')
  }

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded shadow">
      <h2 className="text-2xl font-medium mb-4">Profile</h2>
      <div className="grid gap-4">
        <label className="flex flex-col">
          <span className="text-sm">Full Name</span>
          <input name="fullName" value={profile.fullName} onChange={handleChange} className="mt-1 p-2 rounded border" />
        </label>
        <label className="flex flex-col">
          <span className="text-sm">Year of Study</span>
          <input name="year" value={profile.year} onChange={handleChange} className="mt-1 p-2 rounded border" />
        </label>
        <label className="flex flex-col">
          <span className="text-sm">Branch</span>
          <input name="branch" value={profile.branch} onChange={handleChange} className="mt-1 p-2 rounded border" />
        </label>
        <div className="flex gap-2 mt-4">
          <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded">Save & Continue</button>
          <button onClick={() => navigate('/')} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </div>
    </div>
  )
}
