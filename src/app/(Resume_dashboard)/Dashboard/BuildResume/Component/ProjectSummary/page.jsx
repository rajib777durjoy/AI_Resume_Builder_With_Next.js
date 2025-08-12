'use client'
import { contextApi } from '@/app/ResumeContext/page'
import React, { useContext, useEffect, useState } from 'react'

const ProjectSummary = () => {
  const { resumeData, setresumeData } = useContext(contextApi)

  // Make sure desc is always an array
  const initProjects = resumeData[0].projects.map(p => ({
    ...p,
    desc: Array.isArray(p.desc) ? p.desc : [p.desc || '']
  }))

  const [projects, setProjects] = useState(initProjects)

  const updateField = (i, field, value) => {
    const copy = [...projects]
    copy[i] = { ...copy[i], [field]: value }
    setProjects(copy)
  }

  const updateBullet = (projIndex, bulletIndex, value) => {
    const copy = [...projects]
    copy[projIndex].desc[bulletIndex] = value
    setProjects(copy)
  }

  const addProj = () => {
    setProjects(prev => [
      ...prev,
      { name: '', liveLink: '', githublink: '', githubServerLink: '', desc: [''] }
    ])
  }

  const removeProj = (i) => {
    if (projects.length > 1) {
      setProjects(projects.filter((_, idx) => idx !== i))
    }
  }

  const addBullet = (i) => {
    const copy = [...projects]
    copy[i].desc.push('')
    setProjects(copy)
  }

  const removeBullet = (projIndex, bulletIndex) => {
    const copy = [...projects]
    if (copy[projIndex].desc.length > 1) {
      copy[projIndex].desc.splice(bulletIndex, 1)
      setProjects(copy)
    }
  }

  useEffect(() => {
    setresumeData(prev => {
      const updated = [...prev]
      updated[0] = { ...updated[0], projects }
      return updated
    })
  }, [projects])

  return (
    <form className="w-full  p-4">
      {projects.map((p, i) => (
        <div key={i} className="border-b border-dashed border-gray-500 mb-4 pb-4">
          {/* Basic info */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <input
              className="text-white border rounded-sm px-2 h-[50px]"
              placeholder="Project Name"
              value={p.name}
              onChange={e => updateField(i, 'name', e.target.value)}
            />
            <input
              className="text-white border rounded-sm px-2 h-[50px]"
              placeholder="Live Link"
              value={p.liveLink}
              onChange={e => updateField(i, 'liveLink', e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <input
              className="text-white border rounded-sm px-2 h-[50px]"
              placeholder="Github Client Link"
              value={p.githublink}
              onChange={e => updateField(i, 'githublink', e.target.value)}
            />
            <input
              className="text-white border rounded-sm px-2 h-[50px]"
              placeholder="Github Server Link"
              value={p.githubServerLink}
              onChange={e => updateField(i, 'githubServerLink', e.target.value)}
            />
          </div>

          {/* Bullets */}
          <label className="block mb-2 font-semibold">Project Summary:</label>
          {p.desc.map((b, idx) => (
            <div key={idx} className="flex items-center mb-2">
              <input
                className="flex-grow p-2 rounded bg-gray-800 border border-gray-600"
                placeholder={`Bullet point #${idx + 1}`}
                value={b}
                onChange={e => updateBullet(i, idx, e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeBullet(i, idx)}
                disabled={p.desc.length === 1}
                className="ml-2 text-red-500"
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addBullet(i)}
            className="mt-2 px-4 py-1 bg-indigo-600 rounded"
          >
            + Add Bullet
          </button>

          {/* Remove project */}
          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={() => removeProj(i)}
              disabled={projects.length === 1}
              className="text-red-500 border border-red-500 px-4 py-1 rounded"
            >
              Remove Project
            </button>
          </div>
        </div>
      ))}

      {/* Add new project */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={addProj}
          className="border-2 px-4 py-2 rounded text-green-500 border-green-500"
        >
          + Add Project
        </button>
      </div>
    </form>
  )
}

export default ProjectSummary


