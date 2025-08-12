import { contextApi } from '@/app/ResumeContext/page';
import React, { useContext, useEffect, useState } from 'react';

const EducationForm = () => {
  const { resumeData, setresumeData } = useContext(contextApi);

  // Initialize educationList from resumeData[0].education (assuming this is correct)
  const [educationList, setEducationList] = useState(resumeData[0]?.education || []);

  // Initialize languages list from resumeData[0].languages or empty array
  const [languages, setLanguages] = useState(resumeData[0]?.languages || []);

  // Handle change for a specific education entry
  const handleChange = (index, field, value) => {
    const updated = [...educationList];
    updated[index][field] = value;
    setEducationList(updated);
  };

  // Add new education entry
  const addEducation = () => {
    setEducationList([...educationList, { school: '', degree: '', period: '' }]);
  };

  // Remove education entry
  const removeEducation = (index) => {
    if (educationList.length === 1) return;
    setEducationList(educationList.filter((_, i) => i !== index));
  };

  // Handle language input change
  const handleLanguageChange = (index, value) => {
    const updated = [...languages];
    updated[index] = value;
    setLanguages(updated);
  };

  // Add new language
  const addLanguage = () => {
    setLanguages([...languages, '']);
  };

  // Remove language
  const removeLanguage = (index) => {
    if (languages.length === 1) return;
    setLanguages(languages.filter((_, i) => i !== index));
  };

  // Update resumeData whenever educationList or languages change
  useEffect(() => {
    setresumeData((prev) => {
      const updated = [...prev];
      updated[0] = {
        ...updated[0],
        education: educationList,
        languages: languages,
      };
      return updated;
    });
  }, [educationList, languages, setresumeData]);

  console.log("resumedaf langusf:",resumeData)
  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-900 text-white rounded-md shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Education Details</h2>

      {educationList.map((edu, index) => (
        <div key={index} className="mb-8 border-b border-gray-700 pb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Education #{index + 1}</h3>
            <button
              onClick={() => removeEducation(index)}
              className="text-red-500 hover:text-red-700 font-semibold"
              disabled={educationList.length === 1}
              title="Remove Education"
            >
              Remove
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="School/University"
              value={edu.school}
              onChange={(e) => handleChange(index, 'school', e.target.value)}
              className="p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) => handleChange(index, 'degree', e.target.value)}
              className="p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              placeholder="Period (e.g. 2018 - 2022)"
              value={edu.period}
              onChange={(e) => handleChange(index, 'period', e.target.value)}
              className="p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      ))}

      <div className="text-center mb-8">
        <button
          onClick={addEducation}
          type="button"
          className="px-6 py-2 bg-green-600 rounded text-white font-semibold hover:bg-green-700"
        >
          + Add Education
        </button>
      </div>

      {/* Languages Section */}
      <h2 className="text-2xl font-bold mb-6 text-center">Languages</h2>

      {languages.map((lang, index) => (
        <div key={index} className="flex items-center mb-4">
          <input
            type="text"
            placeholder={`Language #${index + 1}`}
            value={lang}
            onChange={(e) => handleLanguageChange(index, e.target.value)}
            className="flex-grow p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={() => removeLanguage(index)}
            className="ml-3 text-red-500 hover:text-red-700 font-bold"
            disabled={languages.length === 1}
            title="Remove Language"
          >
            &times;
          </button>
        </div>
      ))}

      <div className="text-center">
        <button
          onClick={addLanguage}
          type="button"
          className="px-6 py-2 bg-blue-600 rounded text-white font-semibold hover:bg-blue-700"
        >
          + Add Language
        </button>
      </div>
    </div>
  );
};

export default EducationForm;

