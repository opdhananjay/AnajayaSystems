/**
 * ============================================================================
 * HERO.JSX - Homepage Hero Section
 * ============================================================================
 * 
 * Premium hero section inspired by Zoho, Stripe, Linear, Vercel
 * 
 * Features:
 * - Clean, professional layout
 * - Strong typography hierarchy
 * - Generous whitespace
 * - Subtle background pattern
 * - Realistic dashboard mockup
 * - Calm, confident aesthetic
 * ============================================================================
 */

import { motion } from 'framer-motion';
import { ArrowRight, Users, Zap, TrendingUp, Activity, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-20 overflow-hidden bg-mesh-gradient">
      {/* Noise texture overlay for handcrafted feel */}
      <div className="absolute inset-0 bg-noise" />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      
      {/* Organic gradient blobs - positioned asymmetrically */}
      <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-gradient-to-bl from-primary-200/20 via-primary-100/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-[20%] left-[-5%] w-[350px] h-[350px] bg-gradient-to-tr from-violet-100/15 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute top-[60%] right-[30%] w-[200px] h-[200px] bg-gradient-to-t from-primary-50/20 to-transparent rounded-full blur-2xl" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* ==================== LEFT CONTENT ==================== */}
          <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-xs mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-gray-600">Now accepting new projects</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-[2.5rem] sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] tracking-tight text-gray-900 mb-6"
            >
               Custom Software Built Around{' '}
              <span className="text-primary-600">Your Business</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-lg text-gray-600 mb-10 leading-relaxed"
            >
              We help startups and growing businesses build web applications,
              SaaS platforms, CRM systems, and automation tools that simplify
              operations, improve productivity, and support long-term growth.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Start a project
                <ArrowRight className="w-4 h-4" />
              </Link>
              {/* <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
              >
                View our work
              </Link> */}
            </motion.div>

            {/* Trust indicators */}
            {/* <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-gray-200"
            >
              <p className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-4">Trusted by teams at</p>
              <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start">
                {['Startups', 'Agencies', 'Enterprises'].map((item, idx) => (
                  <span key={idx} className="text-sm font-medium text-gray-400">{item}</span>
                ))}
              </div>
            </motion.div> */}
          </div>

          {/* ==================== RIGHT CONTENT - DASHBOARD MOCKUP ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            {/* Main Dashboard Card */}
            <div className="relative bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden">
              {/* Window header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-3 py-1 rounded-md bg-white border border-gray-200 text-xs text-gray-500">
                    analytics.anjayasystems.com
                  </div>
                </div>
              </div>
              
              {/* Dashboard content */}
              <div className="p-5">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Dashboard Overview</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Last 30 days performance</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-medium text-emerald-700">Live</span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-gray-500">Users</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900">12.4k</p>
                    <p className="text-xs text-emerald-600 font-medium mt-0.5">+18.2%</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-gray-500">Revenue</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900">$84k</p>
                    <p className="text-xs text-emerald-600 font-medium mt-0.5">+24.5%</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Activity className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs text-gray-500">Active</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900">94%</p>
                    <p className="text-xs text-gray-400 mt-0.5">Stable</p>
                  </div>
                </div>

                {/* Chart Area */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-gray-600">Revenue Trend</span>
                    <span className="text-xs text-gray-400">This month</span>
                  </div>
                  <div className="h-24 flex items-end justify-between gap-1">
                    {[35, 52, 45, 68, 55, 72, 85, 62, 78, 90, 75, 95].map((height, index) => (
                      <motion.div
                        key={index}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.03 }}
                        className="flex-1 bg-primary-500 rounded-sm"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="absolute -top-3 -right-3 bg-white px-3 py-2.5 rounded-lg border border-gray-200 shadow-lg"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Revenue up</p>
                  <p className="text-xs text-emerald-600">+32% this month</p>
                </div>
              </div>
            </motion.div>

            {/* Floating activity card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.8 }}
              className="absolute -bottom-3 -left-3 bg-white px-3 py-2.5 rounded-lg border border-gray-200 shadow-lg"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">New signup</p>
                  <p className="text-xs text-gray-500">Just now</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
