import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Volume2, VolumeX, CloudRain, Coffee, Radio, Play, Pause } from 'lucide-react';

export default function AudioMixer() {
  const { trackAudioLayers } = useApp();
  
  // Track state
  const [tracks, setTracks] = useState({
    rain: { id: 'rain', name: 'Rainfall', icon: CloudRain, active: false, volume: 0.5, color: 'text-blue-400' },
    cafe: { id: 'cafe', name: 'Cozy Café', icon: Coffee, active: false, volume: 0.5, color: 'text-amber-400' },
    noise: { id: 'noise', name: 'White Noise', icon: Radio, active: false, volume: 0.3, color: 'text-emerald-400' },
  });

  // Web Audio Context & Nodes Refs
  const audioCtxRef = useRef(null);
  const sourcesRef = useRef({ rain: null, cafe: null, noise: null });
  const gainsRef = useRef({ rain: null, cafe: null, noise: null });

  // Initialize Audio Context on demand (due to browser autoplay policies)
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // --- Procedural Synthesizers ---
  
  // 1. Brown Noise Generator (deeper, warmer for Rain)
  const createBrownNoise = (ctx) => {
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5; // Amplify slightly
    }
    
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return source;
  };

  // 2. Pink Noise Generator (for Cafe hum)
  const createPinkNoise = (ctx) => {
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0, b1, b2, b3, b4, b5, b6;
    b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
    
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      data[i] *= 0.11; // head room rescue
      b6 = white * 0.115926;
    }
    
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return source;
  };

  // 3. White Noise Generator
  const createWhiteNoise = (ctx) => {
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return source;
  };

  // Start sound synthesizers
  const startSound = (trackId) => {
    initAudio();
    const ctx = audioCtxRef.current;
    
    // Create gain node for volume control
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(tracks[trackId].volume, ctx.currentTime);
    
    let sourceNode;
    
    if (trackId === 'rain') {
      // Rainfall: Brown noise + lowpass filter
      sourceNode = createBrownNoise(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 650; // Muffly rain sound
      
      sourceNode.connect(filter);
      filter.connect(gainNode);
    } else if (trackId === 'cafe') {
      // Cozy Cafe: Pink noise + occasional crackle generator
      sourceNode = createPinkNoise(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 450; // Warm cafe rumble
      
      // Let's add a crackling/pop node for cup clinks/fire crackles
      const crackleGain = ctx.createGain();
      crackleGain.gain.setValueAtTime(0.04, ctx.currentTime);
      
      const crackleSource = createWhiteNoise(ctx);
      const crackleFilter = ctx.createBiquadFilter();
      crackleFilter.type = 'bandpass';
      crackleFilter.frequency.value = 2500; // high frequency crackles
      crackleFilter.Q.value = 8.0;
      
      crackleSource.connect(crackleFilter);
      crackleFilter.connect(crackleGain);
      crackleGain.connect(gainNode);
      crackleSource.start();
      
      // Store crackle source so we can close it
      sourcesRef.current.cafeCrackle = crackleSource;
      
      sourceNode.connect(filter);
      filter.connect(gainNode);
    } else {
      // White noise: standard generator + lowpass filter to make it softer
      sourceNode = createWhiteNoise(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1200; // Softer, less harsh noise
      
      sourceNode.connect(filter);
      filter.connect(gainNode);
    }

    gainNode.connect(ctx.destination);
    sourceNode.start();
    
    sourcesRef.current[trackId] = sourceNode;
    gainsRef.current[trackId] = gainNode;
  };

  // Stop sound synthesizers
  const stopSound = (trackId) => {
    if (sourcesRef.current[trackId]) {
      try {
        sourcesRef.current[trackId].stop();
      } catch (err) {}
      sourcesRef.current[trackId] = null;
    }
    if (trackId === 'cafe' && sourcesRef.current.cafeCrackle) {
      try {
        sourcesRef.current.cafeCrackle.stop();
      } catch (err) {}
      sourcesRef.current.cafeCrackle = null;
    }
    gainsRef.current[trackId] = null;
  };

  // Handle playing/toggling tracks
  const handleToggle = (trackId) => {
    const isActivating = !tracks[trackId].active;
    
    if (isActivating) {
      startSound(trackId);
    } else {
      stopSound(trackId);
    }

    const nextTracks = {
      ...tracks,
      [trackId]: { ...tracks[trackId], active: isActivating }
    };

    // Check for layered achievements (runs outside of setState updater)
    const activeCount = Object.values(nextTracks).filter(t => t.active).length;
    trackAudioLayers(activeCount);

    setTracks(nextTracks);
  };

  // Handle slider volume change
  const handleVolumeChange = (trackId, newVolume) => {
    const vol = parseFloat(newVolume);
    
    if (gainsRef.current[trackId] && audioCtxRef.current) {
      gainsRef.current[trackId].gain.setValueAtTime(vol, audioCtxRef.current.currentTime);
    }

    setTracks(prev => ({
      ...prev,
      [trackId]: { ...prev[trackId], volume: vol }
    }));
  };

  // Clean up nodes on unmount
  useEffect(() => {
    return () => {
      Object.keys(tracks).forEach(trackId => {
        stopSound(trackId);
      });
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center flex-1 h-full px-6 py-12 relative">
      <div className="absolute inset-0 bg-radial-glow pointer-events-none z-0" />
      
      <div className="w-full max-w-4xl z-10">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-white glow-primary mb-2">
            Ambient Audio Mixer
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Layer and blend client-side generated frequencies to craft your perfect acoustic workspace.
          </p>
        </div>

        {/* Audio Layering Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.values(tracks).map(track => {
            const Icon = track.icon;
            return (
              <div 
                key={track.id}
                className={`glass-card p-6 rounded-2xl flex flex-col justify-between h-56 transition-all duration-300 ${
                  track.active 
                    ? 'border-indigo-500/40 ring-1 ring-indigo-500/20 bg-indigo-950/20' 
                    : 'border-slate-800 bg-slate-900/40'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl ${track.active ? 'bg-indigo-600/20' : 'bg-slate-800/50'} transition-all`}>
                    <Icon size={24} className={`${track.active ? track.color : 'text-slate-400'} transition-colors`} />
                  </div>
                  
                  {/* Play/Pause Trigger */}
                  <button
                    onClick={() => handleToggle(track.id)}
                    className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 shadow-lg cursor-pointer ${
                      track.active
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {track.active ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                  </button>
                </div>

                {/* Track Details */}
                <div className="mt-4">
                  <span className="text-sm font-semibold tracking-wide text-slate-200">
                    {track.name}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {track.active ? 'Synthesizing...' : 'Idle'}
                  </p>
                </div>

                {/* Custom Volume Slider */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                      Volume
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {Math.round(track.volume * 100)}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <VolumeX size={12} className="text-slate-600" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={track.volume}
                      onChange={(e) => handleVolumeChange(track.id, e.target.value)}
                      disabled={!track.active}
                      className={`w-full h-1 rounded-lg appearance-none cursor-pointer bg-slate-800 transition-opacity ${
                        track.active ? 'opacity-100 accent-indigo-500' : 'opacity-40'
                      }`}
                    />
                    <Volume2 size={12} className="text-slate-500" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ambient Mix Tip */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
          <Volume2 size={14} className="text-indigo-400" />
          <span>Tip: Enable <strong>Rainfall</strong> and <strong>Cozy Café</strong> together for a warm rainy-day study atmosphere!</span>
        </div>
      </div>
    </div>
  );
}
