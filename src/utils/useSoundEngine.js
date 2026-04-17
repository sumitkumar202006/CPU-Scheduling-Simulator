/* src/utils/useSoundEngine.js */
import { useCallback, useRef } from 'react';

const useSoundEngine = (isEnabled) => {
    const lastHoverTime = useRef(0);

    const playTone = useCallback((frequency, duration, volume = 0.02) => {
        if (!isEnabled) return;

        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(frequency, ctx.currentTime);

            // Very gentle fade-in then fade-out
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.02);
            gain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) {
            // silently fail
        }
    }, [isEnabled]);

    const playHover = useCallback(() => {
        // Debounce: ignore if last hover was < 150ms ago
        const now = Date.now();
        if (now - lastHoverTime.current < 150) return;
        lastHoverTime.current = now;

        playTone(440, 0.1, 0.08);
    }, [playTone]);

    const playClick = useCallback(() => {
        playTone(280, 0.15, 0.15);
    }, [playTone]);

    const playSuccess = useCallback(() => {
        playTone(330, 0.2, 0.12);
        setTimeout(() => playTone(440, 0.25, 0.12), 120);
    }, [playTone]);

    return { playHover, playClick, playSuccess };
};

export default useSoundEngine;
