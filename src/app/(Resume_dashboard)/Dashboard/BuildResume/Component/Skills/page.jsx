'use client'
import { contextApi } from '@/app/ResumeContext/page';
import React, { useContext, useEffect, useState } from 'react';

const Skills = () => {
  const { resumeData, setresumeData } = useContext(contextApi);
  const [skills, setSkills] = useState(resumeData[0].skills);

  const handleAddSkill = () => {
    setSkills([...skills, '']);
  };

  const handleRemoveSkill = () => {
    setSkills(skills.slice(0, -1));
  };

  const handleChange = (index, value) => {
    const updateValue = [...skills];
    updateValue[index] = value;
    setSkills(updateValue);
  };

  useEffect(() => {
    setresumeData(prev => {
      const updated = [...prev];
      updated[0] = {
        ...updated[0],
        skills
      };
      return updated;
    });
  }, [skills]);

  return (
    <form className="w-[100%] ">
      {skills.map((skill, ind) => (
        <div key={ind} className="w-[100%] grid gap-2 my-4 px-2">
          <input
            value={skill}
            onChange={(e) => handleChange(ind, e.target.value)}
            className="text-white w-[100%] border rounded-sm px-2 h-[50px]"
            type="text"
            placeholder="Enter Skill Name"
          />
        </div>
      ))}
      <div className="w-[100%] flex">
        <div onClick={handleRemoveSkill} className="w-[30%] mx-auto">
          <button type="button" className="w-[100%] text-md rounded-md text-center border-2 border-red-500 text-red-500 p-2 my-2">Remove</button>
        </div>
        <div onClick={handleAddSkill} className="w-[30%] mx-auto">
          <button type="button" className="w-[100%] text-md rounded-md text-center border-2 border-green-500 text-green-500 p-2 my-2">Add</button>
        </div>
      </div>
    </form>
  );
};

export default Skills;
