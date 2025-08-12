'use client'

import Educationpreview from '@/app/previewComponent/Educationpreview/page';
import Experiencepreview from '@/app/previewComponent/ExperiencePreview/page';
import Headerpreview from '@/app/previewComponent/Headerpreview/page';
import Projectpreview from '@/app/previewComponent/Projectpreview/page';
import Skillpreview from '@/app/previewComponent/Skillpreview/page';



export default function PreviewResume() {

    return (<>
        <div className='w-[100%] flex justify-between bg-amber-50 p-2 px-8'>
            <button className='btn bg-amber-300 w-[100px] py-1 rounded-md'>Home</button>
            <button className='btn bg-amber-300 w-[100px] py-1 rounded-md'>Download</button>
        </div>
        <div className="bg-gray-100 flex justify-center ">
            <div className="bg-white shadow-lg w-full max-w-3xl px-8 py-6 print:shadow-none">
                {/* Header */}
                <Headerpreview></Headerpreview>
                <Skillpreview ></Skillpreview>
                <Experiencepreview ></Experiencepreview>
                <Projectpreview ></Projectpreview>
                <Educationpreview ></Educationpreview>
            </div>

        </div>
    </>

    );
}
