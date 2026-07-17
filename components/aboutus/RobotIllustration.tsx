"use client";

import React from 'react';
import { motion } from 'framer-motion';

const RobotIllustration = () => {
  return (
    <>
      {/* Glowing background effect */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
      />
      
      {/* Robot/AI Illustration */}
      <motion.div
        initial={{ rotateY: -5, scale: 0.98 }}
        whileInView={{ rotateY: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        whileHover={{ 
          rotateY: 2,
          scale: 1.01,
          transition: { duration: 0.15 }
        }}
        className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg aspect-square"
      >
        {/* AI Robot SVG Illustration */}
        <motion.svg
          width="100%"
          height="100%"
          viewBox="0 0 400 400"
          fill="none"
          className="drop-shadow-2xl"
        >
          {/* Robot Head */}
          <motion.circle
            cx="200"
            cy="150"
            r="80"
            fill="url(#robotGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          />
          
          {/* Robot Eyes */}
          <motion.circle
            cx="175"
            cy="135"
            r="12"
            fill="#06b6d4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.15, delay: 0.3 }}
          />
          <motion.circle
            cx="225"
            cy="135"
            r="12"
            fill="#06b6d4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.15, delay: 0.32 }}
          />
          
          {/* Robot Body */}
          <motion.rect
            x="150"
            y="220"
            width="100"
            height="120"
            rx="20"
            fill="url(#robotGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.2 }}
          />
          
          {/* Circuit Lines */}
          <motion.path
            d="M170 250 L200 250 L200 280 L230 280"
            stroke="#06b6d4"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.4 }}
          />
          <motion.path
            d="M170 270 L190 270 L190 300 L220 300"
            stroke="#06b6d4"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.45 }}
          />
          
          {/* Arms */}
          <motion.circle
            cx="100"
            cy="260"
            r="25"
            fill="url(#robotGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: 0.35 }}
          />
          <motion.circle
            cx="300"
            cy="260"
            r="25"
            fill="url(#robotGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: 0.37 }}
          />
          
          {/* Connecting lines */}
          <motion.line
            x1="150"
            y1="260"
            x2="125"
            y2="260"
            stroke="#3b82f6"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.15, delay: 0.4 }}
          />
          <motion.line
            x1="250"
            y1="260"
            x2="275"
            y2="260"
            stroke="#3b82f6"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.15, delay: 0.42 }}
          />
          
          {/* Floating particles */}
          {[...Array(8)].map((_, i) => (
            <motion.circle
              key={i}
              cx={120 + Math.cos(i * 0.785) * 150}
              cy={200 + Math.sin(i * 0.785) * 100}
              r="3"
              fill="#06b6d4"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.7 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.15, 
                delay: 0.6 + i * 0.02,
                repeat: Infinity,
                repeatType: "reverse",
                repeatDelay: 0.4
              }}
            />
          ))}
          
          {/* Gradients */}
          <defs>
            <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
        </motion.svg>
        
        {/* Pulsing rings around the robot */}
        <motion.div
          className="absolute inset-0 rounded-full border border-blue-500/30"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1.2, opacity: [0, 0.5, 0] }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.75,
            delay: 0.75,
            repeat: Infinity,
            repeatDelay: 0.4
          }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border border-cyan-500/20"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1.1, opacity: [0, 0.3, 0] }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.75,
            delay: 0.9,
            repeat: Infinity,
            repeatDelay: 0.4
          }}
        />
      </motion.div>
    </>
  );
};

export default RobotIllustration;