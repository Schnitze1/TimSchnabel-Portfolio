'use client';

import { useEffect, useRef } from 'react';
import styles from './CanvasBackground.module.css';

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = 750;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      const numLines = 14; // Many lines like the original
      const spacing = height / (numLines + 1);

      ctx.lineWidth = 1.5;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(54, 242, 194, 0.45)'; // Cyan/green matching theme

      for (let i = 0; i < numLines; i++) {
        ctx.beginPath();
        
        for (let x = 0; x < width; x += 4) {
          let y = (i + 1) * spacing;
          
          // Combine multiple sine waves for jagged pseudo-random look
          const time = offset * 0.005;
          const pos = x * 0.01;
          const pos2 = x * 0.03;
          
          y += Math.sin(pos + time + i) * 15;
          y += Math.sin(pos2 - time * 1.5 + i * 2) * 8;
          y += Math.sin(x * 0.1 + time * 3) * 3; // high freq detail
          
          // Occasional spikes to mimic the jagged EEG look
          if (Math.sin(pos * 0.5 + time + i) > 0.98) {
             y += (Math.sin(x * 0.5) * 40);
          }

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      offset += 1.5; // Speed
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={styles.eegBackground}>
      <div className={styles.eegContainer}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
    </div>
  );
}
