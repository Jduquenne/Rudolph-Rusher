import React from 'react';

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center overflow-hidden font-sans">
            <div className="w-full max-w-lg h-[100dvh] bg-gradient-to-b from-slate-800 to-slate-900 text-white relative shadow-2xl overflow-hidden flex flex-col">
                {/* Effet de neige simple (optionnel) */}
                <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle,_#ffffff_1px,_transparent_1px)] [background-size:20px_20px]"></div>

                {children}
            </div>
        </div>
    );
};