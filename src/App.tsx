import { useState, useRef, useEffect } from 'react';
import './App.css';
import type { ThemeType } from './types';
import ThemedButton from './components/ThemedButton';
import withTheme from './hoc/withTheme';

const ThemedButtonWithTheme = withTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const handleToggle = () => {
    setTheme(prevState => (prevState === 'light' ? 'dark' : 'light'));
  }  

  return (
    <div className={`container ${theme}`}>
      <button type="button" className={`toggle-btn ${theme}`} onClick={handleToggle}>
        Переключить тему(сейчас: {theme})
      </button>
      <ThemedButtonWithTheme ref={ref} theme={theme} />
    </div>
  )
}

export default App
