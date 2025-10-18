import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import RegistrationForm from './components/RegistrationForm';
import DigitalIdCard from './components/DigitalIdCard';
import Faq from './components/Faq';
import Chatbot from './components/Chatbot';
import ChatIcon from './components/icons/ChatIcon';
import CloseIcon from './components/icons/CloseIcon';
import NblLogo from './components/icons/NblLogo';
import { UserData } from './types';

type View = 'landing' | 'registration';

const App: React.FC = () => {
  const [view, setView] = useState<View>('landing');
  const [registeredUser, setRegisteredUser] = useState<UserData | null>(null);
  const [isIdCardVisible, setIsIdCardVisible] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleRegistrationSuccess = (data: UserData) => {
    setRegisteredUser(data);
    setIsIdCardVisible(true);
  };

  const RegistrationPortal = () => (
    <div className="animate-fade-in">
        <header className="text-center mb-10">
          <a href="#" onClick={(e) => { e.preventDefault(); setView('landing'); }} className="inline-block">
            <NblLogo className="mx-auto h-16 w-auto mb-4 text-brand-dark dark:text-brand-light" />
          </a>
          <h1 className="text-4xl font-extrabold text-brand-dark dark:text-brand-light">Intelligent Registration & Support</h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Powered by Gemini AI</p>
      </header>
       <main>
        <RegistrationForm onSuccess={handleRegistrationSuccess} />
        <Faq />
      </main>
      <footer className="text-center mt-16 pb-4">
        <p className="text-gray-500 dark:text-gray-400">&copy; {new Date().getFullYear()} NBL's Academy. All Rights Reserved.</p>
      </footer>
    </div>
  );
  
  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark text-gray-900 dark:text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      {view === 'landing' ? (
        <LandingPage onApplyClick={() => setView('registration')} />
      ) : (
        <RegistrationPortal />
      )}
      
      {isIdCardVisible && registeredUser && (
        <DigitalIdCard user={registeredUser} onClose={() => setIsIdCardVisible(false)} />
      )}

      {isChatOpen && <Chatbot onClose={() => setIsChatOpen(false)} />}
      
      <button
        onClick={() => setIsChatOpen(prev => !prev)}
        className="fixed bottom-5 right-5 bg-brand-red text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform z-50"
        aria-label="Toggle Chat"
      >
        {isChatOpen ? <CloseIcon className="w-8 h-8" /> : <ChatIcon className="w-8 h-8" />}
      </button>
    </div>
  );
};

export default App;