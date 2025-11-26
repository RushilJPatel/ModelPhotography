import React from 'react';
import { motion } from 'framer-motion';

const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', title: 'Portrait' },
    { id: 2, src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', title: 'Urban' },
    { id: 3, src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', title: 'Fashion' },
    { id: 4, src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', title: 'Model' },
    { id: 5, src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', title: 'Studio' },
    { id: 6, src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', title: 'Lifestyle' },
];

const Gallery = () => {
    return (
        <section style={{ padding: 'var(--spacing-xl) 0', background: 'var(--bg-color)' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center' }}
                >
                    SELECTED WORKS
                </motion.h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: 'var(--spacing-md)'
                }}>
                    {photos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02 }}
                            style={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            <img
                                src={photo.src}
                                alt={photo.title}
                                style={{ width: '100%', height: '400px', objectFit: 'cover', transition: 'transform 0.5s' }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                padding: '1rem',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                                opacity: 0,
                                transition: 'opacity 0.3s'
                            }}
                                className="overlay"
                            >
                                <h3 style={{ fontSize: '1.2rem' }}>{photo.title}</h3>
                            </div>
                            <style>{`
                div:hover .overlay { opacity: 1; }
              `}</style>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
