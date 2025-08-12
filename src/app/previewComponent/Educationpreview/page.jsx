import { contextApi } from '@/app/ResumeContext/page';
import React, { useContext } from 'react';

const Educationpreview = () => {
    const { resumeData } = useContext(contextApi)
    return (
        <section className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800 border-b  mb-2">Education</h2>
            {resumeData[0]?.education?.map((ed, i) => (
                <div key={i} className="mb-2">
                    <p className="text-md  text-gray-900">{ed.school}</p>
                    <div className="flex justify-between">
                        <span className=" text-sm text-gray-900">{ed.degree}</span>
                        <span className="text-sm text-gray-600">{ed.period}</span>
                    </div>

                </div>
            ))}
            <div className='w-[100%] text-black'>
                <h3 className='text-lg font-semibold'>Languages</h3>
                <div className='flex flex-wrap'>
                    {resumeData && resumeData[0]?.languages?.length > 0 ? (
                        resumeData[0].languages.map((language, id) => <li key={id} className='mx-2 text-black '>{language}</li>)
                    ) : (
                        <li>No languages added</li>
                    )}
                </div>


            </div>

        </section>
    );
};

export default Educationpreview;