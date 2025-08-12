'use client'
import { useRouter } from 'next/navigation';
import React from 'react';
import { FiPlus } from "react-icons/fi";
const Dashboard = () => {
    const route=useRouter()
    return (
        <div className='w-[100%] min-h-screen border'>
            <h1 className='text-2xl text-yellow-200'>Dashboard</h1>
            <div className='w-[100%]  border my-5'>
                <div className='w-[90%] mx-auto grid grid-cols-2 my-10 gap-6 '>
                   <div className=' p-2'>
                    <h1>Build Your Resume For Dream Job </h1>
                   <p>Description:</p>
                   </div>

                    <div onClick={()=>route.push('../Dashboard/BuildResume')} className='border h-[400px] rounded-md p-2 flex justify-center items-center'>
                       <div className='flex  '><FiPlus className='text-6xl'></FiPlus></div>
                    </div>
                </div>
                <hr />
                <div className='w-[90%] mx-auto grid grid-cols-2 my-10 gap-6 '>
                   <div className=' p-2'>
                    <h1>Customize Your Resume use to AI</h1>
                   <p>Description:</p>
                   </div>

                    <div onClick={()=>route.push('../Dashboard/CustomizeResume')} className='border h-[400px] rounded-md p-2 flex justify-center items-center'>
                       <div className='flex '><FiPlus className='text-6xl'></FiPlus></div>
                    </div>
                </div>
                <hr />
                <div className='w-[90%] mx-auto grid grid-cols-2 my-10 gap-6 '>
                   <div className=' p-2'>
                    <h1>Upload Resume and Check ATS Score with AI</h1>
                   <p>Description:</p>
                   </div>
                    <div onClick={()=>route.push('../Dashboard/ATS_Checker')} className=' border h-[400px] rounded-md p-2 flex justify-center items-center'>
                       <div className='flex '><FiPlus className='text-6xl'></FiPlus></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;