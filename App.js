import { useEffect, useState } from 'react';

import LoginScreen from './LoginScreen';
import OnboardingScreen from './OnboardingScreen';
import SignupScreen from './SignupScreen';
import SplashScreen from './SplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  if (!onboardingDone) {
    return <OnboardingScreen onDone={() => setOnboardingDone(true)} />;
  }

  if (showSignup) {
    return <SignupScreen onBack={() => setShowSignup(false)} />;
  }

  return <LoginScreen onGetStarted={() => setShowSignup(true)} />;
}
