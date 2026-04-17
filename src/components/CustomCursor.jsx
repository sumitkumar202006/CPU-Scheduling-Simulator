/* src/components/CustomCursor.jsx */
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
    const [isHovering, setIsHovering] = useState(false);
    const [isTouchDevice, setIsTouchDevice] = useState(false);
    
    // Smooth motion values
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    
    const springConfig = { damping: 25, stiffness: 300 };
    const springX = useSpring(cursorX, springConfig);
    const springY = useSpring(cursorY, springConfig);

    useEffect(() => {
        // Detect touch capability
        setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);

        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const checkHover = () => {
            const hoveredElement = document.querySelector(':hover');
            const isClickable = hoveredElement?.closest('button, select, input, a, [role="button"]');
            setIsHovering(!!isClickable);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', checkHover);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', checkHover);
        };
    }, [cursorX, cursorY]);

    if (isTouchDevice) return null;

    return (
        <>
            {/* Outer Ring */}
            <motion.div
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: '2px solid var(--neon-coral)',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    translateX: springX,
                    translateY: springY,
                    x: '-50%',
                    y: '-50%',
                }}
                animate={{
                    scale: isHovering ? 1.5 : 1,
                    opacity: 1,
                    borderColor: isHovering ? 'var(--electric-blue)' : 'var(--neon-coral)',
                    borderStyle: isHovering ? 'dashed' : 'solid',
                    rotate: isHovering ? 360 : 0
                }}
                transition={{
                    rotate: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                    }
                }}
            />
            
            {/* Inner Dot */}
            <motion.div
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: 'var(--neon-coral)',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    translateX: cursorX,
                    translateY: cursorY,
                    x: '-50%',
                    y: '-50%',
                }}
                animate={{
                    scale: isHovering ? 0.5 : 1,
                    backgroundColor: isHovering ? 'var(--electric-blue)' : 'var(--neon-coral)',
                }}
            >
                {/* Blink Effect on Hover */}
                {isHovering && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1 }}
                        animate={{ opacity: [0, 0.5, 0], scale: [1, 3, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: '50%',
                            backgroundColor: 'var(--electric-blue)',
                        }}
                    />
                )}
            </motion.div>
        </>
    );
};

export default CustomCursor;
