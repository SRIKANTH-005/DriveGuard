import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import CoreIdea from './components/CoreIdea';
import PipelineSection from './components/PipelineSection';
import LiveDemo from './components/LiveDemo';
import DrivingReport from './components/DrivingReport';
import TechStack from './components/TechStack';
import Footer from './components/Footer';

export default function App() {
  const [logs, setLogs] = useState([]);

  const handleAddLog = (newLog) => {
    setLogs(prev => [newLog, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#05070D] text-[#F4F6FB] selection:bg-primary/30 selection:text-white">
      {/* Dynamic Header Navbar */}
      <Navbar />

      {/* Hero Welcome Panel */}
      <Hero />

      {/* Problem Definition */}
      <ProblemStatement />

      {/* Core Capabilities */}
      <CoreIdea />

      {/* Step-by-Step Processing Pipeline */}
      <PipelineSection />

      {/* Real-time Vision Camera Demo */}
      <LiveDemo onAddLogEvent={handleAddLog} />

      {/* Post-Trip Driving Report Dashboard */}
      <DrivingReport logs={logs} />

      {/* Model & Dataset Tech Credentials */}
      <TechStack />

      {/* Footer with safety disclaimers */}
      <Footer />
    </div>
  );
}
