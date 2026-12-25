import { Sun,Moon } from "lucide-react";
import useTheme from "../../hooks/useTheme";
import styles from './ThemeToggle.module.css'

function ThemeToggle() {
    const {theme, toggleTheme} = useTheme();

    const isDarkMode = theme === 'dark'; // BOOLEAN , Check if the current theme is dark mode

    return (
        <button className={styles.toggle} onClick={toggleTheme}
         aria-label={
        isDarkMode
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }>
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
    );
}
export default ThemeToggle