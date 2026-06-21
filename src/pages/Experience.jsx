import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getExperience, saveExperience } from '../utils/storage'

export default function Experience() {
  const navigate = useNavigate()
  const [exp, setExp] = useState({ dsa: '', reactProjects: '', mlProject: '' })

  useEffect(() => {
    const stored = getExperience()
    if (stored) setExp(stored)
  }, [])

  function handleSave() {
    saveExperience(exp)
    navigate('/dashboard')
  }

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h2 className="text-2xl font-medium mb-4">Experience Assessment</h2>

      <div className="space-y-4">
        <div>
          <div className="font-medium">DSA Problems Solved</div>
          <div className="mt-2 flex gap-3">
            <label className="inline-flex items-center gap-2"><input type="radio" name="dsa" value="0-25" checked={exp.dsa === '0-25'} onChange={() => setExp((e) => ({ ...e, dsa: '0-25' }))} />0-25</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="dsa" value="26-100" checked={exp.dsa === '26-100'} onChange={() => setExp((e) => ({ ...e, dsa: '26-100' }))} />26-100</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="dsa" value="101-300" checked={exp.dsa === '101-300'} onChange={() => setExp((e) => ({ ...e, dsa: '101-300' }))} />101-300</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="dsa" value="300+" checked={exp.dsa === '300+'} onChange={() => setExp((e) => ({ ...e, dsa: '300+' }))} />300+</label>
          </div>
        </div>

        <div>
          <div className="font-medium">React Projects Built</div>
          <div className="mt-2 flex gap-3">
            <label className="inline-flex items-center gap-2"><input type="radio" name="reactProjects" value="0" checked={exp.reactProjects === '0'} onChange={() => setExp((e) => ({ ...e, reactProjects: '0' }))} />0</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="reactProjects" value="1" checked={exp.reactProjects === '1'} onChange={() => setExp((e) => ({ ...e, reactProjects: '1' }))} />1</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="reactProjects" value="2-3" checked={exp.reactProjects === '2-3'} onChange={() => setExp((e) => ({ ...e, reactProjects: '2-3' }))} />2-3</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="reactProjects" value="4+" checked={exp.reactProjects === '4+'} onChange={() => setExp((e) => ({ ...e, reactProjects: '4+' }))} />4+</label>
          </div>
        </div>

        <div>
          <div className="font-medium">Machine Learning Project Built</div>
          <div className="mt-2 flex gap-3">
            <label className="inline-flex items-center gap-2"><input type="radio" name="mlProject" value="Yes" checked={exp.mlProject === 'Yes'} onChange={() => setExp((e) => ({ ...e, mlProject: 'Yes' }))} />Yes</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="mlProject" value="No" checked={exp.mlProject === 'No'} onChange={() => setExp((e) => ({ ...e, mlProject: 'No' }))} />No</label>
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
        <button onClick={() => navigate('/skills')} className="px-4 py-2 border rounded">Back</button>
      </div>
    </div>
  )
}
