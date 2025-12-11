import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Snowflake } from 'lucide-react';

export const BootScreen = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => navigate('/menu'), 2500);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="flex-1 flex flex-col items-center justify-center bg-red-700 text-white">
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring" }}
            >
                <Snowflake size={80} />
            </motion.div>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-4xl font-black mt-4 tracking-tighter"
            >
                REINDEER RUSH
            </motion.h1>
            <p className="mt-2 opacity-80 text-sm">Chargement des cadeaux...</p>
        </div>
    );
};