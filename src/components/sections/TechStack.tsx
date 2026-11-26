"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

const SkillCategory = React.memo(function SkillCategory({
  title,
  skills,
}: {
  title: string;
  skills: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full bg-slate-800/30 p-6 rounded-2xl border border-slate-800 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
    >
      <h3 className="text-xl font-semibold text-slate-200 mb-4 border-b border-slate-800 pb-3 flex items-center justify-between">
        <span>{title}</span>
        <span className="text-xs font-normal text-slate-500">
          {skills.length} skills
        </span>
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1.5 bg-slate-800/80 text-slate-300 text-sm rounded-lg border border-slate-700/50 hover:border-primary/40 hover:bg-primary/15 hover:text-primary transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
});

export const TechStack = React.memo(function TechStack() {
  return (
    <div className="h-full">
      <SectionHeading
        title="Tech Stack"
        subtitle="Technologies, tools & core concepts I work with"
        center={false}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SkillCategory title="Backend" skills={portfolioData.skills.backend} />
        <SkillCategory title="Frontend" skills={portfolioData.skills.frontend} />
        <SkillCategory title="Database" skills={portfolioData.skills.database} />
        <SkillCategory title="Cloud & DevOps" skills={portfolioData.skills.cloud} />
        <SkillCategory title="Tools" skills={portfolioData.skills.tools} />
        <SkillCategory title="Concepts" skills={portfolioData.skills.concepts} />
      </div>
    </div>
  );
});