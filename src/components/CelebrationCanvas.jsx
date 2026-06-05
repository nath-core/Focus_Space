import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export default function CelebrationCanvas() {
  const { celebrationActive, setCelebrationActive } = useApp();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!celebrationActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Resize canvas to full viewport
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle details
    const colors = [
      '#6366f1', // Indigo
      '#a855f7', // Purple
      '#ec4899', // Pink
      '#10b981', // Emerald
      '#f59e0b', // Amber
      '#3b82f6', // Blue
      '#ef4444', // Red
    ];

    const particles = [];
    const particleCount = 120;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 50,
        y: canvas.height + 20, // Start just below bottom of screen
        radius: Math.random() * 5 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 12, // Horizontal velocity
        vy: -Math.random() * 16 - 10,  // Vertical launch velocity
        gravity: 0.35,
        drag: 0.98,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        opacity: 1,
        fadeSpeed: 0.004 + Math.random() * 0.004,
        shape: Math.random() > 0.5 ? 'circle' : 'square',
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let aliveParticles = 0;

      particles.forEach(p => {
        if (p.opacity <= 0) return;
        aliveParticles++;

        // Update physics
        p.vx *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.fadeSpeed;

        // Render particle
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.radius, -p.radius, p.radius * 2, p.radius * 2);
        }
        ctx.restore();
      });

      // Stop if all particles faded out
      if (aliveParticles > 0) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCelebrationActive(false);
      }
    };

    animate();

    // Force finish after 4.5 seconds
    const timeoutId = setTimeout(() => {
      setCelebrationActive(false);
    }, 4500);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };
  }, [celebrationActive, setCelebrationActive]);

  if (!celebrationActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-50 pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
