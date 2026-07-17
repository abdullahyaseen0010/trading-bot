"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const [currentPrice, setCurrentPrice] = useState(9000);

  // Simulate price changes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice(prev => prev + (Math.random() - 0.5) * 100);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Crypto icons data
  const cryptoIcons = [
    { name: 'Apple', symbol: '🍎', color: 'bg-gray-600' },
    { name: 'Bitcoin', symbol: '₿', color: 'bg-orange-500' },
    { name: 'Tesla', symbol: 'T', color: 'bg-red-500' },
    { name: 'Ethereum', symbol: 'Ξ', color: 'bg-gray-400' },
    { name: 'Dash', symbol: '◈', color: 'bg-blue-400' },
    { name: 'Litecoin', symbol: 'Ł', color: 'bg-gray-300' },
  ];

  // Candlestick chart data
  const candlesticks = [
    { type: 'red', height: 60, position: 20 },
    { type: 'blue', height: 80, position: 15 },
    { type: 'red', height: 45, position: 25 },
    { type: 'blue', height: 70, position: 18 },
    { type: 'blue', height: 90, position: 12 },
    { type: 'blue', height: 120, position: 8 },
    { type: 'red', height: 85, position: 15 },
    { type: 'red', height: 75, position: 18 },
    { type: 'blue', height: 95, position: 10 },
    { type: 'blue', height: 110, position: 5 },
    { type: 'blue', height: 140, position: 2 },
    { type: 'blue', height: 160, position: 0 },
  ];

  // Trust badges
  const trustBadges = [
    { name: 'agency', icon: '🏢' },
    { name: 'venture', icon: '🚀' },
    { name: 'company', icon: '🏭' },
    { name: 'application', icon: '☁️' },
    { name: 'business', icon: '💼' },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 overflow-hidden">
      {/* Animated background network */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full">
          {/* Animated network lines */}
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
            d="M100,200 Q400,100 800,300 T1200,200"
            stroke="url(#gradient1)"
            strokeWidth="1"
            fill="none"
          />
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.2 }}
            transition={{ duration: 2, delay: 0.4, ease: "easeOut" }}
            d="M0,400 Q300,200 600,450 T1200,350"
            stroke="#3b82f6"
            strokeWidth="1"
            fill="none"
          />
          
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          
          {/* Animated dots */}
          {[...Array(15)].map((_, i) => (
            <motion.circle
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.6 }}
              transition={{ duration: 0.3, delay: i * 0.05 + 0.5, ease: "easeOut" }}
              cx={100 + i * 80}
              cy={200 + Math.sin(i) * 100}
              r="2"
              fill="#3b82f6"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Hero Content */}
        <div className="text-center mb-12 sm:mb-16 pt-16 sm:pt-12 lg:pt-0">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight px-2"
          >
            From Code to Coins: Create, Simulate &
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Deploy Winning Crypto Strategies
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed px-4"
          >
            Effortlessly Access Web Data At Scale With The Most Trusted And
            High-Speed Proxy Network. Built For Performance, Privacy, And
            Ease—Perfect For Powering Your Data-Driven Goals
          </motion.p>
          
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold px-8 sm:px-12 py-3 sm:py-4 rounded-xl text-base sm:text-lg transition-all duration-300 shadow-lg shadow-blue-500/25"
          >
            Buy NOW
          </motion.button>
        </div>

        {/* Trading Chart Section */}
        <div className="relative mb-12 sm:mb-16">
          {/* Crypto Icons - Responsive positioning */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="absolute right-0 sm:right-4 lg:right-0 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2 sm:space-y-4 z-20"
          >
            {cryptoIcons.map((crypto, index) => (
              <motion.div
                key={crypto.name}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.05, ease: "easeOut" }}
                whileHover={{ scale: 1.2, transition: { duration: 0.2 } }}
                className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 ${crypto.color} rounded-full flex items-center justify-center text-white font-bold shadow-lg cursor-pointer text-xs sm:text-sm lg:text-base`}
              >
                {crypto.symbol}
              </motion.div>
            ))}
          </motion.div>

          {/* Price Display */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
            className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg font-bold text-sm sm:text-base lg:text-lg shadow-lg"
          >
            ${currentPrice.toLocaleString()}
          </motion.div>

          {/* Candlestick Chart */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="flex items-end justify-center space-x-1 sm:space-x-2 lg:space-x-4 h-32 sm:h-48 lg:h-64 mb-8 sm:mb-12 lg:mb-16 px-4 sm:px-8"
          >
            {candlesticks.map((candle, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{ height: `${candle.height * (window.innerWidth < 640 ? 0.5 : window.innerWidth < 1024 ? 0.75 : 1)}px` }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.05, ease: "easeOut" }}
                className="relative flex flex-col items-center"
              >
                {/* Candlestick body */}
                <div
                  className={`w-3 sm:w-4 lg:w-6 rounded-sm ${
                    candle.type === 'red' 
                      ? 'bg-gradient-to-b from-red-400 to-red-600' 
                      : 'bg-gradient-to-b from-blue-400 to-blue-600'
                  } shadow-lg`}
                  style={{ height: `${candle.height * (window.innerWidth < 640 ? 0.5 : window.innerWidth < 1024 ? 0.75 : 1)}px` }}
                />
                
                {/* Candlestick wick */}
                <div
                  className={`w-0.5 ${
                    candle.type === 'red' ? 'bg-red-300' : 'bg-blue-300'
                  }`}
                  style={{ height: '10px' }}
                />
                
                {/* Grid line */}
                <div className="w-0.5 bg-slate-600 opacity-30 absolute bottom-0" style={{ height: '100px' }} />
              </motion.div>
            ))}
          </motion.div>

          {/* Price Labels */}
          <div className="absolute right-12 sm:right-16 lg:right-20 top-1/2 transform -translate-y-1/2 space-y-4 sm:space-y-6 lg:space-y-8 text-slate-400 text-xs sm:text-sm">
            <div>$10,000</div>
            <div>$8,000</div>
            <div>$7,000</div>
            <div>$6,000</div>
          </div>

          {/* AAP Buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
            className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-8 sm:mb-12 lg:mb-16 px-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold transition-all duration-300 shadow-lg text-sm sm:text-base w-full sm:w-auto"
            >
              🔄 AAP 167.50 USD
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold transition-all duration-300 shadow-lg text-sm sm:text-base w-full sm:w-auto"
            >
              🍎 AAP
            </motion.button>
          </motion.div>
        </div>

        {/* Trust Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1, ease: "easeOut" }}
          className="text-center px-4"
        >
          <h3 className="text-base sm:text-lg lg:text-xl text-slate-300 mb-6 sm:mb-8">
            Trusted By The Best Companies Around The World
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-12 opacity-60">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={badge.name}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.1 + index * 0.05, ease: "easeOut" }}
                whileHover={{ scale: 1.1, opacity: 1, transition: { duration: 0.2 } }}
                className="flex items-center space-x-2 sm:space-x-3 text-slate-400 cursor-pointer"
              >
                <span className="text-lg sm:text-xl lg:text-2xl">{badge.icon}</span>
                <span className="font-semibold text-sm sm:text-base lg:text-lg">{badge.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;