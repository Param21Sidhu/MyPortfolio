import {useState, useEffect} from 'react';

function getInitialTheme() {
    try{
        const savedTheme = localStorage.getItem('theme');

        if(savedTheme === 'dark' || savedTheme === 'light') { 
            return savedTheme;
        }
    } catch (error) {
        console.error('Error reading theme from localStorage:', error);
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    return prefersDark ? 'dark' : 'light';
}



function useTheme() {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try{
            localStorage.setItem('theme', theme);
        }catch (error) {
            console.error('Error saving theme to localStorage:', error);
        }
    
    },[theme]);

    function toggleTheme() {
        setTheme((prevTheme) =>
             (prevTheme === 'dark' ? 'light' : 'dark'));
    }
    return {theme, toggleTheme};
}

export default useTheme;