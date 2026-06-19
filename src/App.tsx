import { useState } from 'react';
import StartScreen from './components/StartScreen';
import TopicScreen from './components/TopicScreen';
import './App.css';

type Screen = 'start' | 'topic';

export default function App() {
  const [screen, setScreen] = useState<Screen>('start');

  return (
    <div className="app-wrapper">
      {screen === 'start' ? (
        <StartScreen onStart={() => setScreen('topic')} />
      ) : (
        <TopicScreen />
      )}
    </div>
  );
}
