import { contextApi } from '@/app/ResumeContext/page';
import React, { useContext } from 'react';

const Experiencepreview = () => {
    const {resumeData}=useContext(contextApi);
    console.log('experiencer',resumeData[0])
    return (
        <section className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-1 mb-2">Experience</h2>
                        {resumeData[0]?.experience?.map((exp, i) => (
                            <div key={i} className="mb-4">
                                <div className="flex justify-between">
                                    <h3 className="font-semibold text-gray-900">{exp?.role}</h3>
                                    <span className="text-sm text-gray-600">{exp?.period}</span>
                                </div>
                                <p className="text-sm text-gray-700 italic">{exp.company}</p>
                                <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                                    {exp?.bullets?.map((b, idx) => <li key={idx}>{b}</li>)}
                                </ul>
                            </div>
                        ))}
                    </section>
    );
};

export default Experiencepreview;