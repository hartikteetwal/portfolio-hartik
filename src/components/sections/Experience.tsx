"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { TbBriefcase, TbCalendar, TbMapPin } from "react-icons/tb";

export const ExperienceSection = React.memo(function ExperienceSection() {
  return (
    <div className="h-full">
      <SectionHeading
        title="Experience"
        subtitle="My professional journey & key contributions"
        center={false}
      />

      <div className="relative border-l-2 border-slate-800 ml-3 md:ml-4 pl-6 md:pl-10 space-y-10">
        {portfolioData.experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative bg-slate-800/30 border border-slate-800 hover:border-primary/40 rounded-2xl p-6 md:p-8 transition-all"
          >
            {/* Outer Timeline Dot */}
            <span className="absolute -left-[33px] md:-left-[49px] top-8 h-4 w-4 rounded-full bg-slate-950 border-2 border-primary ring-4 ring-primary/20" />

            {/* Case 1: Multiple Roles in Same Company (Promotion / Intern -> Full-Time) */}
            {exp.roles && exp.roles.length > 0 ? (
              <div>
                {/* Company Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-6 mb-6 border-b border-slate-800/80">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
                      <TbBriefcase size={22} className="text-primary shrink-0" />
                      {exp.company}
                    </h3>
                    {exp.location && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-slate-400 text-sm">
                        <TbMapPin size={16} className="text-secondary" />
                        {exp.location}
                      </div>
                    )}
                  </div>

                  {exp.totalPeriod && (
                    <span className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full w-fit">
                      <TbCalendar size={16} />
                      {exp.totalPeriod}
                    </span>
                  )}
                </div>

                {/* Nested Roles Timeline */}
                <div className="relative border-l-2 border-slate-700/70 ml-2 pl-6 space-y-8">
                  {exp.roles.map((roleItem, rIdx) => (
                    <div key={rIdx} className="relative">
                      {/* Inner Role Dot */}
                      <span
                        className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 ${rIdx === 0
                            ? "bg-primary border-primary ring-4 ring-primary/20"
                            : "bg-slate-900 border-slate-500"
                          }`}
                      />

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h4 className="text-xl font-bold text-slate-100">
                            {roleItem.title}
                          </h4>
                          {roleItem.type && (
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-md border ${roleItem.type === "Internship"
                                  ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                  : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                }`}
                            >
                              {roleItem.type}
                            </span>
                          )}
                        </div>

                        <span className="text-xs sm:text-sm font-medium text-slate-400">
                          {roleItem.period}
                        </span>
                      </div>

                      <ul className="list-disc list-outside ml-5 space-y-2 text-slate-300/90 leading-relaxed text-sm md:text-base">
                        {roleItem.description.map((desc, i) => (
                          <li key={i}>{desc}</li>
                        ))}
                      </ul>

                      {roleItem.highlights && roleItem.highlights.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {roleItem.highlights.map((item, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-medium px-3 py-1 rounded-full bg-slate-900 text-primary border border-primary/20"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Case 2: Standard Single Role Entry (Fallback for future companies) */
              <>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-1.5 text-slate-400 text-sm">
                      <span className="flex items-center gap-1.5 font-medium text-slate-300">
                        <TbBriefcase size={17} className="text-primary" />
                        {exp.company}
                      </span>
                      {exp.location && (
                        <span className="flex items-center gap-1">
                          <TbMapPin size={16} className="text-secondary" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full w-fit">
                    <TbCalendar size={16} />
                    {exp.period}
                  </span>
                </div>

                <ul className="list-disc list-outside ml-5 space-y-2.5 text-slate-300/90 leading-relaxed">
                  {exp.description?.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>

                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-2">
                      Key Deliverables:
                    </span>
                    {exp.highlights.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-slate-900 text-primary border border-primary/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
});