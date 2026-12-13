import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { CYBER_EVENTS, type EventId } from './data/events';
import { SplashIntro } from './components/SplashIntro';
import { Navbar } from './components/Navbar';
import { HeroCity } from './components/HeroCity';
import { CrewStorySection } from './components/CrewStorySection';
import { CyberpunkCity } from './components/CyberpunkCity';
import { EventDetailView } from './components/EventDetailView';
import { EventsMatrix } from './components/EventsMatrix';
import { SponsorsSection } from './components/SponsorsSection';
import { Footer } from './components/Footer';
import { RegistrationDialog } from './components/RegistrationDialog';

function parseEventFromHash(): EventId | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#event/')) return null;
  const candidate = hash.replace('#event/', '') as EventId;
  return CYBER_EVENTS.some((e) => e.id === candidate) ? candidate : null;
}

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeEventId, setActiveEventId] = useState<EventId | null>(() =>
    parseEventFromHash()
  );
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerTrack, setRegisterTrack] = useState<EventId | null>(null);
  const [motionPaused, setMotionPaused] = useState<boolean>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Sync body class for CSS reduced/paused motion control
  useEffect(() => {
    document.body.classList.toggle('ck-motion-paused', motionPaused);
  }, [motionPaused]);

  // Listen to browser hash back/forward
  useEffect(() => {
    const onHashChange = () => {
      setActiveEventId(parseEventFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const runViewTransition = (update: () => void) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (!doc.startViewTransition || motionPaused) {
      update();
      return;
    }
    doc.startViewTransition(() => {
      flushSync(update);
    });
  };

  const scrollToElement = (id: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth', block: 'start' });
      }
    });
  };

  const handleSelectEvent = (id: EventId) => {
    window.history.replaceState(null, '', `#event/${id}`);
    runViewTransition(() => {
      setActiveEventId(id);
    });
    scrollToElement('event-detail-view');
  };

  const handleBackToCity = () => {
    window.history.replaceState(null, '', '#cyber-city');
    runViewTransition(() => {
      setActiveEventId(null);
    });
    scrollToElement('cyber-city');
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId !== 'event-detail-view' && activeEventId) {
      // Keep event open or scroll straight to requested section
      scrollToElement(sectionId);
      return;
    }
    scrollToElement(sectionId);
  };

  const handleOpenRegister = (eventId: EventId | null = null) => {
    setRegisterTrack(eventId);
    setRegisterOpen(true);
  };

  const activeEventTitle = activeEventId
    ? CYBER_EVENTS.find((e) => e.id === activeEventId)?.title ?? null
    : null;

  return (
    <>
      {showSplash && (
        <SplashIntro
          motionPaused={motionPaused}
          onEnter={() => {
            runViewTransition(() => setShowSplash(false));
          }}
        />
      )}

      <Navbar
        onNavigateSection={handleNavigateSection}
        onReplaySplash={() => setShowSplash(true)}
        onOpenRegister={() => handleOpenRegister(activeEventId)}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((v) => !v)}
        activeEventTitle={activeEventTitle}
      />

      <main>
        <HeroCity
          onExploreCity={() => scrollToElement('cyber-city')}
          onExploreCrew={() => scrollToElement('crew-story')}
          onOpenRegister={() => handleOpenRegister(null)}
          motionPaused={motionPaused}
          splashVisible={showSplash}
        />

        <CrewStorySection onSelectEvent={handleSelectEvent} motionPaused={motionPaused} />

        <CyberpunkCity
          selectedEventId={activeEventId}
          onEnterEvent={handleSelectEvent}
          motionPaused={motionPaused}
        />

        {activeEventId && (
          <EventDetailView
            eventId={activeEventId}
            onBackToCity={handleBackToCity}
            onSelectEvent={handleSelectEvent}
            onOpenRegister={(id) => handleOpenRegister(id)}
          />
        )}

        <EventsMatrix
          activeEventId={activeEventId}
          onSelectEvent={handleSelectEvent}
        />

        <SponsorsSection />
      </main>

      <Footer
        onSelectEvent={handleSelectEvent}
        onReplaySplash={() => setShowSplash(true)}
      />

      <RegistrationDialog
        open={registerOpen}
        initialEventId={registerTrack}
        onClose={() => setRegisterOpen(false)}
      />
    </>
  );
}

export default App;
