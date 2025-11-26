import React from 'react';
import Gallery from '../components/Gallery';
import { motion } from 'framer-motion';

const Portfolio = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ paddingTop: '80px' }}
        >
            <div className="container">
                <h1 style={{ margin: '2rem 0', textAlign: 'center' }}>PORTFOLIO</h1>
            </div>
            <Gallery />
        </motion.div>
    );
};

export default Portfolio;
