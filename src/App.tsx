import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import './App.css';
import { parseWhatsAppChat, parseInstagramMessages, combineMessages, parsePhotos } from './utils/parsers';
import { analyzeChat, calculateMilestones } from './utils/analytics';
import { Message, ChatStatistics, RelationshipMilestones, Photo } from './types';
import HeroSection from './components/HeroSection';
import StatsOverview from './components/StatsOverview';
import PhotoGallery from './components/PhotoGallery';
import TimelineChart from './components/TimelineChart';
import WordAnalysis from './components/WordAnalysis';
import EmojiAnalysis from './components/EmojiAnalysis';
import ActivityPatterns from './components/ActivityPatterns';
import SentimentJourney from './components/SentimentJourney';
import SpecialMoments from './components/SpecialMoments';
import SharedContentAnalysis from './components/SharedContentAnalysis';
import PersonalMessage from './components/PersonalMessage';
import DataUploader from './components/DataUploader';
import MessageViewer from './components/MessageViewer';
import ParticleEffects from './components/ParticleEffects';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [statistics, setStatistics] = useState<ChatStatistics | null>(null);
  const [milestones, setMilestones] = useState<RelationshipMilestones | null>(null);
  const [showConfetti, setShowConfetti] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState(0);

  // Load sample data on mount
  useEffect(() => {
    loadSampleData();
  }, []);

  // Hide confetti after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const loadSampleData = async () => {
    try {
      setLoading(true);

      // Load WhatsApp data
      const whatsappResponse = await fetch('/data/whatsapp/chat.txt');
      const whatsappText = await whatsappResponse.text();
      const whatsappMessages = parseWhatsAppChat(whatsappText);

      // Load Instagram data
      const instagramResponse = await fetch('/data/instagram/messages.json');
      const instagramData = await instagramResponse.json();
      const instagramMessages = parseInstagramMessages(instagramData);

      // Load photos
      const photosResponse = await fetch('/data/media/sample-photos.json');
      const photosData = await photosResponse.json();
      const loadedPhotos = parsePhotos(photosData);

      // Combine all messages
      const allMessages = combineMessages(whatsappMessages, instagramMessages);

      // Analyze data
      const stats = analyzeChat(allMessages);
      const relationshipMilestones = calculateMilestones(allMessages);

      setMessages(allMessages);
      setPhotos(loadedPhotos);
      setStatistics(stats);
      setMilestones(relationshipMilestones);
      setDataLoaded(true);
    } catch (error) {
      console.error('Error loading sample data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDataUpload = (uploadedMessages: Message[], uploadedPhotos: Photo[]) => {
    const stats = analyzeChat(uploadedMessages);
    const relationshipMilestones = calculateMilestones(uploadedMessages);

    setMessages(uploadedMessages);
    setPhotos(uploadedPhotos);
    setStatistics(stats);
    setMilestones(relationshipMilestones);
    setDataLoaded(true);
  };

  const sections = [
    'hero',
    'stats',
    'messages',
    'gallery',
    'timeline',
    'words',
    'emojis',
    'activity',
    'sentiment',
    'shared',
    'moments',
    'message'
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center text-white"
        >
          <div className="animate-pulse">
            <div className="text-6xl mb-4">💕</div>
            <p className="text-xl">Loading your love story...</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden relative">
      <ParticleEffects />

      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          numberOfPieces={200}
          recycle={false}
          colors={['#FF6B9D', '#C66EFC', '#FFC0CB', '#FFD700']}
        />
      )}

      {/* Navigation dots */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 hidden md:flex flex-col space-y-2">
        {sections.map((section, index) => (
          <button
            key={section}
            onClick={() => {
              document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
              setActiveSection(index);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === index
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to ${section} section`}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative">
        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex items-center justify-center p-4">
          <HeroSection milestones={milestones} />
        </section>

        {/* Data Uploader */}
        {!dataLoaded && (
          <section className="min-h-screen flex items-center justify-center p-4">
            <DataUploader onDataLoaded={handleDataUpload} />
          </section>
        )}

        {dataLoaded && statistics && milestones && (
          <>
            {/* Stats Overview */}
            <section id="stats" className="min-h-screen flex items-center justify-center p-4">
              <StatsOverview statistics={statistics} milestones={milestones} />
            </section>

            {/* Message Viewer */}
            <section id="messages" className="min-h-screen flex items-center justify-center p-4">
              <MessageViewer messages={messages} />
            </section>

            {/* Photo Gallery */}
            <section id="gallery" className="min-h-screen flex items-center justify-center p-4">
              <PhotoGallery photos={photos} />
            </section>

            {/* Timeline Chart */}
            <section id="timeline" className="min-h-screen flex items-center justify-center p-4">
              <TimelineChart data={statistics.messagesOverTime} />
            </section>

            {/* Word Analysis */}
            <section id="words" className="min-h-screen flex items-center justify-center p-4">
              <WordAnalysis
                wordFrequency={statistics.wordFrequency}
                messagesBySender={statistics.messagesBySender}
                messages={messages}
              />
            </section>

            {/* Emoji Analysis */}
            <section id="emojis" className="min-h-screen flex items-center justify-center p-4">
              <EmojiAnalysis emojiUsage={statistics.emojiUsage} />
            </section>

            {/* Activity Patterns */}
            <section id="activity" className="min-h-screen flex items-center justify-center p-4">
              <ActivityPatterns
                hourlyActivity={statistics.mostActiveHours}
                dailyActivity={statistics.mostActiveDays}
                responseTime={statistics.responseTime}
              />
            </section>

            {/* Sentiment Journey */}
            <section id="sentiment" className="min-h-screen flex items-center justify-center p-4">
              <SentimentJourney sentimentData={statistics.sentiment} />
            </section>

            {/* Shared Content Analysis */}
            <section id="shared" className="min-h-screen flex items-center justify-center p-4">
              <SharedContentAnalysis sharedContent={statistics.sharedContent} />
            </section>

            {/* Special Moments */}
            <section id="moments" className="min-h-screen flex items-center justify-center p-4">
              <SpecialMoments
                milestones={milestones}
                firstILoveYou={statistics.firstILoveYou}
                longestDay={statistics.longestConversationDay}
              />
            </section>

            {/* Personal Message */}
            <section id="message" className="min-h-screen flex items-center justify-center p-4">
              <PersonalMessage />
            </section>
          </>
        )}

        {/* Footer */}
        <footer className="text-center text-white py-8 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-lg mb-2">Made with ❤️ for the most amazing person in the world</p>
            <p className="text-sm opacity-75">Happy Birthday, my love! 🎂</p>
          </motion.div>
        </footer>
      </div>

      {/* Hidden easter egg */}
      <motion.div
        className="fixed bottom-4 left-4 text-white text-2xl opacity-0 pointer-events-none"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 3, delay: 10, repeat: Infinity, repeatDelay: 30 }}
      >
        I love you ❤️
      </motion.div>
    </div>
  );
}

export default App;
