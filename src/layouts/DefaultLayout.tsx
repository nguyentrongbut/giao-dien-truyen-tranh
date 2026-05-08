// ** React
import React from 'react';

// ** Layout components
import Header from "@/layouts/components/Header";

const DefaultLayout = ({children}: { children: React.ReactNode }) => {
    return (
        <>
            <Header/>
            <main className='flex flex-col min-h-[70vh] mt-header'>
                {children}
            </main>
        </>
    );
};

export default DefaultLayout;