import React, { useState } from 'react';
import HearderInfo from '../Component/HeaderInfo/page';
import Skills from '../Component/Skills/page';
import ProjectSummary from '../Component/ProjectSummary/page';
import ExperienceForm from '../Component/ExperienceForm/page';
import EducationForm from '../Component/EducationForm/page';

const ResumeForm = () => {
    const [pageCount, setpageCount] = useState(1);
    return (
        <div className='w-[90%] min-h-screen mx-auto border-2'>
            <div className='flex justify-between w-[100%] px-2 my-4'>
                {pageCount > 1 ? <button disabled={pageCount == 1} onClick={() => setpageCount(pageCount - 1)} className='btn border px-3 rounded-sm'>Back</button> : <button></button>}
                <button disabled={pageCount > 4} onClick={() => setpageCount(pageCount + 1)} className='btn border px-3 rounded-sm'>Next</button>
            </div>
            {/* <h1>{pageCount}</h1> */}
            {pageCount === 1 && <HearderInfo></HearderInfo>}
            {pageCount === 2 && <div><Skills></Skills></div>}
            {pageCount === 3 && <div><ProjectSummary></ProjectSummary></div>}
            {pageCount === 4 && <div><ExperienceForm></ExperienceForm></div>}
            {pageCount === 5 && <div><EducationForm></EducationForm></div>}

            <div className='w-[40%] mx-auto mt-4'>
                <button className='text-center w-[100%] border-2 py-2 my-2 rounded-md'>Help To Gemini AI</button>
            </div>

        </div>
    );
};

export default ResumeForm;