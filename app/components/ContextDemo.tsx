'use client'

import { useContext } from 'react';
import { ThemeContext, ThemeProvider } from '../contexts/ThemeContext';

export default function ContextDemo() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div>
            <h2 className={`text-xl font-bold mb-4 ${theme === 'yellow'
                ? 'text-gray-800'
                : 'text-yellow-500'
                }`}>
                useContext Demo
            </h2>

            <button onClick={toggleTheme} className={`${theme === 'yellow'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-800'
                }`}>
                Click
            </button>

            <p> theme và toggleTheme được gửi từ themecontext qua page qua context demo</p>
        </div>
    );
}
