"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { TbArrowRight, TbDownload, TbCode, TbServer } from "react-icons/tb";
import Link from "next/link";
import Image from "next/image";
import { SocialIcons } from "@/components/ui/SocialIcons";

export const HeroSection = React.memo(function HeroSection() {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <section
      id="about"
      className="flex flex-col justify-center relative pt-12 pb-16 overflow-hidden"
    >
      {/* Subtle Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-20 opacity-30" />

      {/* Background Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/25 rounded-full blur-3xl -z-10 opacity-60" />
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10 opacity-50" />

      <div className="container mx-auto px-4 xl:px-24 z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-14">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 text-center lg:text-left"
          >
            {/* Availability Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/70 border border-slate-700/80 text-xs font-medium text-slate-300 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Available for Full-Stack Opportunities
            </div>

            <p className="text-primary font-medium mb-2 tracking-wide text-lg">
              Hi, I am
            </p>
            <h1 className="text-4xl sm:text-6xl  font-extrabold text-slate-100 mb-4 tracking-tight">
              {portfolioData.name}
            </h1>
            <h2 className="text-2xl md:text-3xl mb-6 bg-gradient-to-r from-primary via-slate-100 to-secondary bg-clip-text text-transparent font-bold">
              {portfolioData.role}
            </h2>

            <p className="text-base md:text-lg text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {portfolioData.about}
            </p>

            {/* Quick Stats Bar */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 mb-8 py-3 px-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div>
                <p className="text-xl md:text-2xl font-bold text-slate-100">2+</p>
                <p className="text-xs text-slate-400">Years Coding</p>
              </div>
              <div className="border-x border-slate-800">
                <p className="text-xl md:text-2xl font-bold text-primary">15+</p>
                <p className="text-xs text-slate-400">Projects Built</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold text-slate-100">MERN</p>
                <p className="text-xs text-slate-400">& Next.js Stack</p>
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start gap-7">
              {/* Buttons */}
              <div className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href="#projects"
                  onClick={handleScrollToProjects}
                  className="px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-slate-950 font-bold rounded-full hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  View Projects <TbArrowRight size={20} />
                </Link>

                <Link
                  href="/files/resume.pdf"
                  target="_blank"
                  className="px-8 py-3.5 border border-slate-700 bg-slate-900/50 text-slate-200 font-semibold rounded-full hover:bg-slate-800 hover:border-slate-600 transition-all flex items-center justify-center gap-2"
                >
                  Resume <TbDownload size={20} />
                </Link>
              </div>

              {/* Social Media Icons */}
              <SocialIcons variant="default" />
            </div>
          </motion.div>

          {/* Right Image with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 group -translate-y-8 md:-translate-y-12 lg:-translate-y-16">
              {/* Deep Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40 rounded-[2rem] rotate-6 scale-105 blur-2xl opacity-40 group-hover:opacity-70 transition-all duration-500" />

              {/* Second Layer (Rotated Card) */}
              <div className="absolute inset-0 bg-slate-800/80 backdrop-blur-sm rounded-[2rem] rotate-3 border border-white/10 group-hover:rotate-6 transition-transform duration-500" />

              {/* Main Image Container */}
              <div className="relative w-full h-full rounded-[2rem] p-[2px] bg-gradient-to-br from-primary to-secondary -rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-2xl">
                <div className="w-full h-full rounded-[calc(2rem-2px)] overflow-hidden bg-slate-900 relative">
                  <Image
                    src={portfolioData.profileImage}
                    alt={portfolioData.name}
                    fill
                    sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                </div>
              </div>

              {/* Floating Badge 1 (Top Left) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2.5 absolute -left-8 top-8 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 px-4 py-2.5 rounded-2xl shadow-xl"
              >
                <div className="p-2 rounded-lg bg-primary/15 text-primary">
                  <TbCode size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Frontend</p>
                  <p className="text-sm font-bold text-slate-100">React & Next.js</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 (Bottom Right) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2.5 absolute -right-6 bottom-8 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 px-4 py-2.5 rounded-2xl shadow-xl"
              >
                <div className="p-2 rounded-lg bg-secondary/15 text-secondary">
                  <TbServer size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Backend & Cloud</p>
                  <p className="text-sm font-bold text-slate-100">Node, AWS & Docker</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});