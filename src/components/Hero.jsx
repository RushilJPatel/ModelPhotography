import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={{
            height: '100vh',
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Background Image Placeholder - In real app, use a high-res image or video */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'url("https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.6)',
                zIndex: -1
            }} />

            <div className="container" style={{ textAlign: 'center', zIndex: 1 }}>
                <motion.h1
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5, ease: [0.6, 0.05, -0.01, 0.9] }}
                    style={{
                        fontSize: 'clamp(3rem, 8vw, 8rem)',
                        marginBottom: '1rem',
                        color: 'var(--text-color)',
                        mixBlendMode: 'overlay'
                    }}
                >
                    CAPTURING <br /> SOUL
                </motion.h1>
                <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
                    style={{
                        fontSize: '1.2rem',
                        maxWidth: '600px',
                        margin: '0 auto',
                        color: 'var(--accent-color)'
                    }}
                >
                    Professional photography that tells your unique story through light and shadow.
                </motion.p>
            </div>
        </section>
    );
};

export default Hero;
