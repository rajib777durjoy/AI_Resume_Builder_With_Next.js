import { contextApi } from '@/app/ResumeContext/page';
import Link from 'next/link';
import React, { useContext } from 'react';

const Headerpreview = () => {
    const { resumeData, setresumeData } = useContext(contextApi)
    return (
        <header className="border-b mb-2">
            {
                resumeData.map((item, index) => <div key={index}>
                    <h1 className="text-2xl font-bold text-gray-900">{item?.first_name}{item?.last_name}</h1>
                    <p className="text-lg text-gray-700">{item?.title}</p>
                    <p className="text-sm text-gray-600 mt-1"><span className='font-bold'>Email:</span><Link href=''>{item?.contact?.email}</Link> | <span className='font-bold'>Location:</span><Link href='' >{item?.contact?.location}</Link> | <Link href=''><span className='font-bold'>Phone:</span>{item?.contact?.phone}</Link></p>
                    <p className="text-sm text-gray-600 mt-1">
                        <span className="font-bold">Portfolio:</span>
                        <Link
                            href={item?.contact?.portfolio || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            {item?.contact?.portfolio}
                        </Link>
                        {" | "}
                        <span className="font-bold">Github:</span>
                        <Link
                            href={item?.contact?.github || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            {item?.contact?.github}
                        </Link>
                        {" | "}
                        <span className="font-bold">Linkedin:</span>
                        <Link
                            href={item?.contact?.linkedin || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            {item?.contact?.linkedin}
                        </Link>
                    </p>

                    <section className="">
                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-1 mb-2">Professional Summary</h2>
                        <p className="text-sm text-gray-700 leading-relaxed">{item?.summary}</p>
                    </section>
                </div>)
            }

        </header>
    );
};

export default Headerpreview;