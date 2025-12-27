import { useEffect, useState } from 'react';
import { HomeScreen } from './components/screens/HomeScreen';
import { CategoriesScreen } from './components/screens/CategoriesScreen';
import { PracticeScreen } from './components/screens/PracticeScreen';
import { FlashcardsScreen } from './components/screens/FlashcardsScreen';
import { SentenceBuilderScreen } from './components/screens/SentenceBuilderScreen';
import { QuizScreen } from './components/screens/QuizScreen';
import { ProgressScreen } from './components/screens/ProgressScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { SignUpScreen } from './components/screens/SignUpScreen';
import { LessonOverview } from './components/LessonOverview';
import { BottomNav } from './components/BottomNav';
import { TopNav } from './components/TopNav';
import { AppSidebar } from './components/AppSidebar';
import { Screen } from './types';

type Tab = 'learn' | 'practice' | 'progress' | 'profile';

const screenTitle: Record<Screen, string> = {
  home: 'Үйрөнүү',
  categories: 'Сабактар',
  lesson: 'Сабак тууралуу',
  practice: 'Практика',
  flashcards: 'Карточкалар',
  'sentence-builder': 'Сүйлөм түзүү',
  quiz: 'Квиз',
  progress: 'Прогресс',
  profile: 'Профиль',
  login: 'Кирүү',
  signup: 'Катталуу',
};

const screenSubtitle: Partial<Record<Screen, string>> = {
  home: 'Күнүмдүк практика',
  categories: 'Сабак тандаңыз',
  lesson: 'Тема жана деталдар',
  practice: 'Көнүгүүлөр жана тесттер',
  flashcards: 'Сөздөрдү бекемдөө',
  'sentence-builder': 'Сүйлөмдөрдү түзүү',
  quiz: 'Кыска текшерүү',
  progress: 'Апталык жыйынтык',
  profile: 'Жеке маалымат',
};

const tabForScreen: Record<Screen, Tab> = {
  home: 'learn',
  categories: 'learn',
  lesson: 'learn',
  flashcards: 'learn',
  'sentence-builder': 'learn',
  quiz: 'learn',
  practice: 'practice',
  progress: 'progress',
  profile: 'profile',
  login: 'learn',
  signup: 'learn',
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentScreen]);

  const showBottomNav = currentScreen !== 'login' && currentScreen !== 'signup';
  const showTopNav = showBottomNav && currentScreen !== 'lesson';

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
    setSidebarOpen(false);
  };

  const handleTabChange = (tab: Tab) => {
    if (tab === 'learn') {
      handleNavigate('home');
    }
    if (tab === 'practice') {
      handleNavigate('practice');
    }
    if (tab === 'progress') {
      handleNavigate('progress');
    }
    if (tab === 'profile') {
      handleNavigate('profile');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'categories':
        return <CategoriesScreen />;
      case 'lesson':
        return (
          <LessonOverview
            onBack={() => handleNavigate('home')}
            onBegin={() => handleNavigate('practice')}
          />
        );
      case 'practice':
        return <PracticeScreen onNavigate={handleNavigate} />;
      case 'flashcards':
        return <FlashcardsScreen />;
      case 'sentence-builder':
        return <SentenceBuilderScreen />;
      case 'quiz':
        return <QuizScreen />;
      case 'progress':
        return <ProgressScreen />;
      case 'profile':
        return <ProfileScreen onNavigate={handleNavigate} />;
      case 'login':
        return (
          <LoginScreen
            onLogin={() => handleNavigate('home')}
            onSignUp={() => handleNavigate('signup')}
          />
        );
      case 'signup':
        return (
          <SignUpScreen
            onSignUp={() => handleNavigate('home')}
            onSignIn={() => handleNavigate('login')}
          />
        );
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  const topNavTone = currentScreen === 'quiz' ? 'dark' : 'light';

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-[390px] mx-auto min-h-screen min-h-[844px] relative">
        {showTopNav && (
          <TopNav
            title={screenTitle[currentScreen]}
            subtitle={screenSubtitle[currentScreen]}
            onMenuClick={() => setSidebarOpen(true)}
            tone={topNavTone}
          />
        )}

        <AppSidebar
          open={sidebarOpen}
          activeScreen={currentScreen}
          onClose={() => setSidebarOpen(false)}
          onNavigate={handleNavigate}
        />

        <main
          key={currentScreen}
          className={`${showBottomNav ? 'pb-24' : ''} page-enter`}
        >
          {renderScreen()}
        </main>

        {showBottomNav && (
          <BottomNav
            activeTab={tabForScreen[currentScreen]}
            onTabChange={handleTabChange}
          />
        )}
      </div>
    </div>
  );
}
