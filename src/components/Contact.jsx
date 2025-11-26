import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section style={{ padding: 'var(--spacing-xl) 0', background: 'var(--glass-bg)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    style={{ maxWidth: '600px', margin: '0 auto' }}
                >
                    <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>GET IN TOUCH</h2>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Name"
                            style={{
                                padding: '1rem',
                                background: 'transparent',
                                border: '1px solid var(--glass-border)',
                                color: 'var(--text-color)',
                                outline: 'none'
                            }}
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            style={{
                                padding: '1rem',
                                background: 'transparent',
                                border: '1px solid var(--glass-border)',
                                color: 'var(--text-color)',
                                outline: 'none'
                            }}
                        />
                        <textarea
                            placeholder="Message"
                            rows="5"
                            style={{
                                padding: '1rem',
                                background: 'transparent',
                                border: '1px solid var(--glass-border)',
                                color: 'var(--text-color)',
                                outline: 'none',
                                resize: 'vertical'
                            }}
                        ></textarea>
                        <button
                            type="submit"
                            style={{
                                padding: '1rem',
                                background: 'var(--text-color)',
                                color: 'var(--bg-color)',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                letterSpacing: '1px',
                                transition: 'transform 0.2s'
                            }}
                        >
                            SEND MESSAGE
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
