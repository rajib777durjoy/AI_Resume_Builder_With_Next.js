import { contextApi } from '@/app/ResumeContext/page';
import Link from 'next/link';
import React, { useContext } from 'react';

const Projectpreview = () => {
    const { resumeData } = useContext(contextApi)
    return (
        <section>
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-1 mb-2">Projects</h2>
            {resumeData[0]?.projects?.map((proj, i) => (
                <div key={i} className="mb-2">
                    <div className='flex justify-between'>
                        <p className="font-medium text-gray-900">{proj.name}</p>
                        <div className='flex '>
                            <Link href={`${proj.liveLink}`} className="font-medium text-blue-400 hover:underline">Live</Link>
                            <Link href={`${proj.githublink}`} className="font-medium mx-4 text-blue-400 hover:underline">Client</Link>
                            <Link href={`${proj.githubServerLink}`} className="font-medium text-blue-400 hover:underline">Server</Link>
                        </div>
                    </div>
                    <p className="text-sm text-gray-700">{proj.desc.map((bullet,id)=><li key={id}>{bullet}</li>
                   )}</p>
                </div>
            ))}
        </section>
    );
};

export default Projectpreview;