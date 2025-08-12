
import { contextApi } from '@/app/ResumeContext/page';
import React, { useContext, useState } from 'react';

const Skillpreview = () => {
    const { resumeData } = useContext(contextApi)
    const [skillsData, setSkillsData] = useState(resumeData[0].skills)
    console.log('skills::', skillsData)
    return (
        <section className="mb-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-1 mb-2">Skills</h2>
            <div className='flex flex-wrap mx-2'>
                {
                    skillsData?.map((data, index) => <ul key={index} className=" text-sm text-gray-700">

                        <li className="p-1 m-1 bg-gray-100 rounded-full border text-gray-800">{data}</li>

                    </ul>)
                }
            </div>



        </section>
    );
};

export default Skillpreview;