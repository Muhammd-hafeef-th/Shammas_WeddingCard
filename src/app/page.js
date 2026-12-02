'use client';

import { useState } from 'react';
import weddingData from '@/data/weddingData';

import OpeningScreen from '@/components/OpeningScreen';
import Navbar from '@/components/Navbar';
import BackgroundEffects from '@/components/ui/BackgroundEffects';
import AudioButton from '@/components/ui/AudioButton';
import HeroSection from '@/components/HeroSection';
import VenueSection from '@/components/VenueSection';
import CountdownSection from '@/components/CountdownSection';
import RSVPSection from '@/components/RSVPSection';
import FamilySection from '@/components/FamilySection';
import WishesSection from '@/components/WishesSection';
import FooterSection from '@/components/FooterSection';

import { useAudioPlayer } from '@/hooks/useAudioPlayer';

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  const { isPlaying, toggle: toggleAudio } = useAudioPlayer();

  return (
    <>
      {/* Opening invitation cover */}
      {!isOpen && (
        <OpeningScreen
          data={weddingData}
          onOpen={() => setIsOpen(true)}
          onStartAudio={() => {
            if (!isPlaying) toggleAudio();
          }}
        />
      )}

      {/* Main wedding invitation */}
      {isOpen && (
        <main className="relative min-h-screen">
          {/* Fixed velvet floral petal background & subtle vignette */}
          <div className="petal-bg-fixed" aria-hidden="true" />
          <div className="petal-bg-overlay" aria-hidden="true" />

          {/* Ambient floating gold particles */}
          <BackgroundEffects />

          {/* Sticky navigation */}
          <Navbar data={weddingData} />

          {/* Centered Page Sections */}
          <div className="relative z-10">
            <HeroSection data={weddingData} />
            <VenueSection data={weddingData} />
            <CountdownSection data={weddingData} />
            <FamilySection data={weddingData} />
            <RSVPSection data={weddingData} />
            <WishesSection data={weddingData} />
            <FooterSection data={weddingData} />
          </div>

          {/* Floating audio toggle */}
          <AudioButton isPlaying={isPlaying} onToggle={toggleAudio} />
        </main>
      )}
    </>
  );
}
