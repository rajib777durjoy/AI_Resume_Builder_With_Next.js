'use client'
import { data } from '@/app/data/page';
import { contextApi } from '@/app/ResumeContext/page';
import React, { useContext, useEffect, useState } from 'react';

const HearderInfo = () => {
    const {resumeData,setresumeData}=useContext(contextApi);
    const [headerInfo, setheaderInfo] = useState(resumeData)
    
    const handleChange = (index, name, value) => {
  const updateValue = [...headerInfo];

  const contactFields = ["location", "email", "phone", "portfolio", "github", "linkedin"];

  if (contactFields.includes(name)) {
    updateValue[index].contact[name] = value;
  } else {
    updateValue[index][name] = value;
  }

  setheaderInfo(updateValue);
};
  useEffect(()=>{
    setresumeData([...resumeData],headerInfo)
  },[headerInfo])
    console.log('headerInfo:::', headerInfo)
    return (
        <form action="" className='w-[100%] '>
            <h1 className='text-center text-3xl font-sans font-bold'>Build Your Dream RESUME</h1>
            {/* <div className='text-white'>{pageCount}</div> */}
            {
                headerInfo?.map((item, index) => <div key={index} className='w-[100%]'>
                    <div className='w-[100%] grid grid-cols-2 gap-2 my-4 px-2'>
                        <input onChange={(e) => handleChange(index, 'first_name', e.target.value)} className='text-white border rounded-sm px-2 h-[50px]' type="text" placeholder='First Name' />
                        <input onChange={(e) => handleChange(index, 'last_name', e.target.value)} className='text-white border rounded-sm px-2 h-[50px]' type="text" placeholder='Last Name' />

                        <input onChange={(e) => handleChange(index, 'title', e.target.value)} className='text-white border rounded-sm px-2 h-[50px]' type='text' placeholder='Title' />
                        <input onChange={(e) => handleChange(index, 'location', e.target.value)} className='text-white border rounded-sm px-2 h-[50px]' type="text" placeholder='Address' />

                        <input onChange={(e) => handleChange(index, 'phone', e.target.value)} type="text" className='text-white border px-2 h-[50px] rounded-sm' placeholder='Phone' />
                        <input onChange={(e) => handleChange(index, 'portfolio', e.target.value)} type="url" className='text-white border px-2 h-[50px] rounded-sm' placeholder='Portfolio link' />
                        <input onChange={(e) => handleChange(index, 'github', e.target.value)} type="url" className='text-white border px-2 h-[50px] rounded-sm' placeholder='Github link' />

                        <input onChange={(e) => handleChange(index, 'linkedin', e.target.value)} type="url" className='text-white border   h-[50px] px-2 rounded-sm' placeholder='Linkedin profile link' />
                        <input onChange={(e) => handleChange(index, 'email', e.target.value)} type="email" className='text-white border h-[50px]  px-2 rounded-sm' placeholder='Email Id' />
                    </div>

                    <div className='w-[100%] px-2'>
                        <textarea onChange={(e) => handleChange(index, 'summary', e.target.value)} rows={8} className='text-white border rounded-sm w-[100%] px-2' type="text" placeholder='Career Objective' />
                    </div>
                </div>
                )
            }
        </form>
    );
};

export default HearderInfo;