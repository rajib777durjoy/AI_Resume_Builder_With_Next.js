'use client'
import React, { useState } from 'react';

import PreviewResume from './Component/PreviewResume/page';
import ResumeProvider from '@/app/ResumeContext/page';
import ResumeForm from './ResumeForm/page';


const BuildResume = () => {

    return (
        <div className='w-[100%] min-h-screen grid grid-cols-2 gap-4'>
            <ResumeProvider>
            <div>
                <ResumeForm></ResumeForm>
            </div>
            <div>
                <PreviewResume></PreviewResume>
            </div>
            </ResumeProvider>
        </div>
    );
};

export default BuildResume;