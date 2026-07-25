/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, CheckCircle, Play, ChevronRight, Award, Lock, Sparkles } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  lessonsCount: number;
  description: string;
  isLocked: boolean;
  lessons: {
    id: string;
    title: string;
    content: string;
  }[];
}

interface LearningHubTabProps {
  userPaid: boolean;
}

export default function LearningHubTab({ userPaid }: LearningHubTabProps) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const COURSES: Course[] = [
    {
      id: 'course-1',
      title: 'Fundamentals of Direct Marketing',
      category: 'Sales & Influence',
      duration: '2.5 Hours',
      lessonsCount: 3,
      description: 'Master the high-value art of lead generation, copywriting, direct sales funnel building, and converting prospects into active partners.',
      isLocked: false,
      lessons: [
        {
          id: 'c1-l1',
          title: 'Introduction to Direct-to-Consumer Sales',
          content: 'Direct marketing cuts out the middleman. By building a direct-to-consumer value chain, you command higher margins. The core of this is matching immediate consumer pain points with explicit solutions. To succeed, focus on immediate action triggers (CTA), robust emotional hooks, and absolute integrity in advertising.'
        },
        {
          id: 'c1-l2',
          title: 'Developing Your Unique Hook & Pitch',
          content: 'Your pitch is your bridge. An effective hook occupies the tension between curiosity and benefit. Keep your message clear, eliminate unnecessary jargon, and structure your value around the "Before vs After" transformation. Practice active listening to match your pitch dynamically to your prospect.'
        },
        {
          id: 'c1-l3',
          title: 'The Psychology of Objections & Closing',
          content: 'Objections are not rejections—they are requests for more information. When a partner says "It is too expensive", they are actually saying "I do not understand the relative value". Reframe cost into an investment comparison. Use low-friction trials or prepaid models (like our ₹500 member system) to make acceptance effortless.'
        }
      ]
    },
    {
      id: 'course-2',
      title: 'Personal Brand Mastery',
      category: 'Branding & Socials',
      duration: '4.2 Hours',
      lessonsCount: 3,
      description: 'Establish authority and construct an organic, automated attraction marketing loop using LinkedIn, Twitter, and premium newsletter distribution.',
      isLocked: !userPaid, // Lock if user is unpaid
      lessons: [
        {
          id: 'c2-l1',
          title: 'Positioning: The Riches are in the Niches',
          content: 'Do not speak to everyone, or you speak to no one. Decide your exact domain (e.g., "Network Marketing Systems for Young Professionals") and craft a cohesive, highly authoritative profile. Your bio must answer: Who do you help? How? What is the proof?'
        },
        {
          id: 'c2-l2',
          title: 'Consistency Engine: Scheduling & Creation',
          content: 'Content is proof of life. Build a database of ideas and schedule 3 high-value text or video posts weekly. Focus on real-life case studies, personal growth failures, and tactical templates that the reader can copy-paste immediately.'
        },
        {
          id: 'c2-l3',
          title: 'Inbound Networking: Moving Followers to Partners',
          content: 'Followers are transient; subscribers are structural. Guide your audience into a specific landing channel (e.g. your Growth Canopy invitation page). Maintain real conversational standards. Inbound marketing succeeds when followers actively reach out to join your inner team.'
        }
      ]
    },
    {
      id: 'course-3',
      title: 'Advanced Leadership & Communication',
      category: 'Leadership & EQ',
      duration: '3 Hours',
      lessonsCount: 3,
      description: 'Construct active, self-replicating vertical organization squads. Learn delegation, public speaking, conflict resolution, and motivational coaching.',
      isLocked: !userPaid, // Lock if user is unpaid
      lessons: [
        {
          id: 'c3-l1',
          title: 'The Principles of Vertical Organization Replication',
          content: 'True leaders do not create followers—they create other leaders. To build a self-sustaining vertical lineage under the Canopy, you must document your methods. Provide templates, script guidelines, and daily accountability structures to your 10 direct referrals.'
        },
        {
          id: 'c3-l2',
          title: 'Effective Squad Communication & Accountability',
          content: 'Implement lightweight, weekly stand-ups. Celebrate top performers in leaderboards to leverage social validation. Provide safe constructive spaces to help lagging branches (dormant referrals) reactivate during cooldowns.'
        },
        {
          id: 'c3-l3',
          title: 'Motivational Psychology and Collective Growth',
          content: 'People support what they help create. Align individual aspirations (buying a laptop, clearing debt) with the team progress goals. Show how their upward spillover placements actively help junior squad members, establishing deep, collaborative loyalty.'
        }
      ]
    }
  ];

  const handleToggleComplete = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter(id => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  // Learning Hub overview
  const totalLessons = COURSES.flatMap(c => c.lessons).length;
  const progressPercent = Math.round((completedLessons.length / totalLessons) * 100);

  return (
    <div className="space-y-6">
      
      {/* Upper Progress Banner */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <BookOpen className="text-[#B7FF2A] w-5 h-5" /> Learning & Development Hub
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">High-value, premium courses designed to build structural life and business skills.</p>
        </div>

        <div className="w-full md:w-48 text-right space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-500">Global Progress</span>
            <span className="font-mono text-[#B7FF2A] font-bold">{progressPercent}% ({completedLessons.length}/{totalLessons})</span>
          </div>
          <div 
            className="w-full bg-[#111] h-1.5 rounded-full overflow-hidden border border-[#222]"
            title={`${totalLessons - completedLessons.length} more lessons required to complete all courses`}
          >
            <div className="bg-[#B7FF2A] h-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      {selectedCourse ? (
        /* ACTIVE COURSE LESSON VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Lessons List Side Column */}
          <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-3xl overflow-hidden p-4 space-y-3.5">
            <button 
              onClick={() => setSelectedCourse(null)}
              className="text-xs text-[#B7FF2A] hover:underline font-semibold block mb-2"
            >
              ← Back to Courses Explorer
            </button>
            <h4 className="text-xs text-gray-500 font-mono uppercase tracking-widest px-2">COURSE CONTENTS</h4>
            
            <div className="space-y-1.5">
              {selectedCourse.lessons.map((lesson, idx) => {
                const isActive = idx === activeLessonIdx;
                const isDone = completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLessonIdx(idx)}
                    className={`w-full text-left p-3 rounded-2xl border transition text-xs flex justify-between items-center ${isActive ? 'bg-[#B7FF2A]/5 border-[#B7FF2A]/20 text-[#B7FF2A]' : 'bg-black/40 border-[#151515] text-gray-400 hover:bg-neutral-900/40'}`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="font-mono text-[10px] text-gray-500">L0{idx + 1}</span>
                      <span className="font-semibold truncate">{lesson.title}</span>
                    </div>
                    {isDone && <CheckCircle className="w-4 h-4 text-[#B7FF2A] flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lesson Content Area Column */}
          <div className="lg:col-span-2 bg-[#0d0d0d] border border-[#1a1a1a] rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-[10px] font-mono text-[#B7FF2A] font-bold block uppercase tracking-widest mb-1">
                {selectedCourse.category} • Lesson 0{activeLessonIdx + 1}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {selectedCourse.lessons[activeLessonIdx].title}
              </h3>
            </div>

            {/* Interactive Video Presentation */}
            <div className="aspect-video bg-black rounded-2xl border border-[#222] flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 z-10"></div>
              <BookOpen className="text-neutral-800 w-24 h-24 stroke-[1]" />
              
              <div className="absolute bottom-6 left-6 z-20">
                <span className="text-white font-bold text-sm">Visual Presentation Slide</span>
                <p className="text-[10px] text-gray-400 mt-0.5">Press 'Mark as Completed' below after digesting the article guidelines.</p>
              </div>

              <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#B7FF2A] text-black flex items-center justify-center font-extrabold shadow-lg shadow-[#B7FF2A]/10 group-hover:scale-110 transition cursor-pointer z-20">
                <Play className="w-5 h-5 fill-black pl-0.5" />
              </div>
            </div>

            {/* Read Article text box */}
            <div className="bg-black/60 border border-[#222] p-5 rounded-2xl text-xs text-gray-300 leading-relaxed font-sans space-y-4">
              <strong className="text-[#B7FF2A] block uppercase font-mono tracking-wider">Lesson Textbook & Strategy Guide:</strong>
              <p>{selectedCourse.lessons[activeLessonIdx].content}</p>
            </div>

            {/* Control buttons */}
            <div className="flex justify-between items-center gap-4 pt-4 border-t border-[#1a1a1a]">
              <button
                id={`lesson-complete-toggle-${selectedCourse.lessons[activeLessonIdx].id}`}
                onClick={() => handleToggleComplete(selectedCourse.lessons[activeLessonIdx].id)}
                className={`flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer ${completedLessons.includes(selectedCourse.lessons[activeLessonIdx].id) ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-[#B7FF2A] hover:bg-[#a3e620] text-black'}`}
              >
                <CheckCircle className="w-4 h-4" />
                {completedLessons.includes(selectedCourse.lessons[activeLessonIdx].id) ? 'Lesson Completed ✓' : 'Mark as Completed'}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setActiveLessonIdx(Math.max(0, activeLessonIdx - 1))}
                  disabled={activeLessonIdx === 0}
                  className="bg-neutral-900 border border-[#222] text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-neutral-800 disabled:opacity-30 text-white"
                >
                  Prev
                </button>
                <button
                  onClick={() => {
                    if (activeLessonIdx < selectedCourse.lessons.length - 1) {
                      setActiveLessonIdx(activeLessonIdx + 1);
                    } else {
                      setSelectedCourse(null);
                    }
                  }}
                  className="bg-[#111] hover:bg-[#1c1c1c] border border-[#222] text-xs font-semibold px-4 py-2.5 rounded-xl text-white"
                >
                  {activeLessonIdx === selectedCourse.lessons.length - 1 ? 'Back to Hub' : 'Next Lesson'}
                </button>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* COURSE GRID EXPLORER */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COURSES.map((course) => (
            <div 
              key={course.id}
              className={`bg-[#0d0d0d] border rounded-3xl p-6 flex flex-col justify-between transition ${course.isLocked ? 'border-red-500/10 opacity-75' : 'border-[#1a1a1a] hover:border-[#B7FF2A]/20'}`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono text-[#B7FF2A] font-bold uppercase tracking-widest">{course.category}</span>
                  <span className="text-[10px] text-gray-500 font-mono">{course.duration}</span>
                </div>

                <h4 className="text-base font-bold text-white mb-2">{course.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed mb-6">{course.description}</p>
              </div>

              <div className="border-t border-[#1a1a1a] pt-4 mt-2">
                {course.isLocked ? (
                  <div className="flex items-center justify-between">
                    <span className="text-red-400 font-mono text-[10px] uppercase font-bold flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5" /> Members-Only Locked
                    </span>
                    <span className="text-[9px] text-gray-500">Requires Active Paid Sub</span>
                  </div>
                ) : (
                  <button
                    id={`view-course-btn-${course.id}`}
                    onClick={() => { setSelectedCourse(course); setActiveLessonIdx(0); }}
                    className="w-full bg-black hover:bg-[#111] border border-[#222] text-white text-xs font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Enter Course Explorer <ChevronRight className="w-4 h-4 text-[#B7FF2A]" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
