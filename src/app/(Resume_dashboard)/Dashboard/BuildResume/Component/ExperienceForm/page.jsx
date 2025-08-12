import { contextApi } from '@/app/ResumeContext/page';
import React, { useContext, useEffect, useState } from 'react';

const ExperienceForm = () => {
    const {resumeData,setresumeData}=useContext(contextApi)
  const [experiences, setExperiences] = useState(resumeData[0].experience);
   console.log('fhdfjdslfjds',experiences)
  // Handle change in input fields
  const handleChange = (index, field, value) => {
    const updated = [...experiences];
    updated[index][field] = value;
    setExperiences(updated);
  };

  // Handle change in bullet points
  const handleBulletChange = (expIndex, bulletIndex, value) => {
    const updated = [...experiences];
    updated[expIndex].bullets[bulletIndex] = value;
    setExperiences(updated);
  };

  // Add new experience
  const addExperience = () => {
    setExperiences([
      ...experiences,
      { company: '', role: '', period: '', bullets: [''] },
    ]);
  };

  // Remove experience
  const removeExperience = (index) => {
    if (experiences.length === 1) return;
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  // Add bullet point for specific experience
  const addBullet = (index) => {
    const updated = [...experiences];
    updated[index].bullets.push('');
    setExperiences(updated);
  };

  // Remove bullet point for specific experience
  const removeBullet = (expIndex, bulletIndex) => {
    const updated = [...experiences];
    if (updated[expIndex].bullets.length === 1) return; 
    updated[expIndex].bullets.splice(bulletIndex, 1);
    setExperiences(updated);
  };
useEffect(() => {
  setresumeData(prev => {
    const updated = [...prev];
    updated[0] = {
      ...updated[0],
      experience: experiences
    };
    return updated;
  });
}, [experiences]);

  return (
    <div className="max-w-3xl mx-auto p-4 bg-gray-900 text-white rounded-md shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Experience Form</h2>
      {experiences?.map((exp, i) => (
        <div key={i} className="mb-8 border-b border-gray-700 pb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Experience #{i + 1}</h3>
            <button
              onClick={() => removeExperience(i)}
              className="text-red-500 hover:text-red-700 font-semibold"
              disabled={experiences.length === 1}
              title="Remove Experience"
            >
              Remove
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Company"
              value={exp.company}
              onChange={(e) => handleChange(i, 'company', e.target.value)}
              className="p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              placeholder="Role"
              value={exp.role}
              onChange={(e) => handleChange(i, 'role', e.target.value)}
              className="p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              placeholder="Period (e.g. Jan 2020 - Dec 2022)"
              value={exp.period}
              onChange={(e) => handleChange(i, 'period', e.target.value)}
              className="p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Achievements / Responsibilities:</label>
            {exp.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-center mb-2">
                <input
                  type="text"
                  placeholder={`Bullet point #${idx + 1}`}
                  value={bullet}
                  onChange={(e) => handleBulletChange(i, idx, e.target.value)}
                  className="flex-grow p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  onClick={() => removeBullet(i, idx)}
                  className="ml-2 text-red-500 hover:text-red-700 font-bold"
                  disabled={exp.bullets.length === 1}
                  title="Remove bullet"
                >
                  &times;
                </button>
              </div>
            ))}
            <button
              onClick={() => addBullet(i)}
              type="button"
              className="mt-2 px-4 py-1 bg-indigo-600 rounded hover:bg-indigo-700"
            >
              + Add Bullet
            </button>
          </div>
        </div>
      ))}

      <div className="text-center">
        <button
          onClick={addExperience}
          type="button"
          className="px-6 py-2 bg-green-600 rounded text-white font-semibold hover:bg-green-700"
        >
          + Add Experience
        </button>
      </div>
    </div>
  );
};

export default ExperienceForm;
