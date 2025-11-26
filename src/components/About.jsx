import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 'var(--spacing-lg)',
                    textAlign: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        style={{ width: '200px', height: '200px', borderRadius: '50%', overflow: 'hidden' }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
                            alt="Photographer"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        style={{ maxWidth: '700px' }}
                    >
                        <h2 style={{ marginBottom: '1rem' }}>THE ARTIST</h2>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--secondary-text)' }}>
                            I am a visual storyteller obsessed with light, composition, and raw emotion.
                            My work explores the intersection of fashion and fine art, creating timeless images
                            that resonate with the soul. With over 10 years of experience, I strive to capture
                            the essence of every subject I photograph.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
