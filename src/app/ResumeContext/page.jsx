'use client'
import React, { createContext, useState } from 'react';
import { data } from '../data/page';

export const contextApi=createContext(null);

const ResumeProvider = ({children}) => {
    const [resumeData,setresumeData]=useState(data);
    const Informatio={
        resumeData,
        setresumeData
    }
    return (
        <contextApi.Provider value={Informatio}>
            {children}
        </contextApi.Provider >
    );
};

export default ResumeProvider;