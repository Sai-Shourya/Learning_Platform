import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  Menu,
  Sparkles,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react';
import Logo from '../../components/common/Logo';
import Button from '../../components/common/Button';
import Avatar from '../../components/common/Avatar';
import { useLMS } from '../../context/LMSContext';
import { useAuth } from '../../context/AuthContext';
import { getCategoryStyle, getDifficultyStyle } from '../../utils/helpers';

export default function LandingPage() {
  const { courses, getCourseEnrolmentCount } = useLMS();
  const { isAuthenticated, currentUser } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredCourses = courses.slice(0, 6);
  const showcaseCourse = featuredCourses[0];
  const instructorCount = new Set(courses.map((course) => course.teacherId)).size;
  const lessonCount = courses.reduce((total, course) => total + (course.lessons?.length || 0), 0);
  const enrollmentCount = courses.reduce(
    (total, course) => total + getCourseEnrolmentCount(course),
    0
  );

  const handleStartTeaching = () => {
    if (isAuthenticated && currentUser?.role === 'teacher') {
      navigate('/teacher/dashboard');
    } else {
      navigate('/signup?role=teacher');
    }
  };

  const handleExplore = () => {
    if (isAuthenticated && currentUser?.role === 'student') {
      navigate('/student/explore');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#18243A]">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#64748B]">
            <a href="#home" className="hover:text-[#6C4CF1] transition-colors">
              Home
            </a>
            <a href="#featured-courses" className="hover:text-[#6C4CF1] transition-colors">
              Explore Courses
            </a>
            <a href="#about" className="hover:text-[#6C4CF1] transition-colors">
              About
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to={currentUser?.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'}
              >
                <Button size="sm">
                  Go to Dashboard <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-xl border border-[#E5EAF2] text-[#18243A]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E5EAF2] px-4 py-4 space-y-3">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#18243A]"
            >
              Home
            </a>
            <a
              href="#featured-courses"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#18243A]"
            >
              Explore Courses
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#18243A]"
            >
              About
            </a>
            <div className="flex items-center gap-3 pt-2">
              <Link to="/login" className="flex-1">
                <Button variant="outline" className="w-full" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/signup" className="flex-1">
                <Button className="w-full" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden bg-hero-gradient pt-14 pb-20 lg:pt-20 lg:pb-28">
        {/* Decorative background blobs */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#6C4CF1]/10 blur-3xl pointer-events-none" />
        <div className="absolute top-20 -right-24 w-96 h-96 rounded-full bg-[#29B6D1]/12 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0EBFF] border border-[#DDD3FE] text-[#6C4CF1] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next-Generation Interactive Learning Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#18243A] leading-[1.12]">
                Learn Something New.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C4CF1] via-[#8B5CF6] to-[#0FAF9A]">
                  Every Single Day.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Discover new skills, learn from experienced teachers and track your progress — all
                in one place.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button size="lg" onClick={handleExplore}>
                  <Compass className="w-5 h-5" />
                  <span>Explore Courses</span>
                </Button>
                <Button variant="outline" size="lg" onClick={handleStartTeaching}>
                  <GraduationCap className="w-5 h-5 text-[#0FAF9A]" />
                  <span>Start Teaching</span>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs font-semibold text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0FAF9A]" />
                  Interactive Lesson Player
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6C4CF1]" />
                  Real-Time Progress Analytics
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#29B6D1]" />
                  Built for Students &amp; Teachers
                </span>
              </div>
            </div>

            {/* Hero Composition with Floating Course Cards */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg">
                {/* Main Preview Window */}
                <div className="rounded-3xl bg-white border border-[#E5EAF2] shadow-card p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#FF7A6B]" />
                      <span className="w-3 h-3 rounded-full bg-[#F5A623]" />
                      <span className="w-3 h-3 rounded-full bg-[#0FAF9A]" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#E5F8F4] text-[#0FAF9A] text-[11px] font-bold">
                      Live Progress Sync
                    </span>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-[#6C4CF1] via-[#8B5CF6] to-[#29B6D1] p-5 text-white relative overflow-hidden">
                    <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/15" />
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                        {showcaseCourse?.category || 'LearnSpace Courses'}
                      </span>
                      <span className="text-xs font-semibold opacity-90">
                        {showcaseCourse
                          ? `${showcaseCourse.lessons?.length || 0} lessons`
                          : 'Explore the catalog'}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold mt-4">
                      {showcaseCourse?.title || 'Start Learning on LearnSpace'}
                    </h3>
                    <p className="text-xs text-white/85 mt-1">
                      {showcaseCourse?.description ||
                        'Discover courses created by LearnSpace instructors.'}
                    </p>
                    <div className="mt-5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-white text-[#6C4CF1] flex items-center justify-center shadow-sm">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold">
                          {showcaseCourse
                            ? `${getCourseEnrolmentCount(showcaseCourse)} enrolled`
                            : 'Courses published by teachers'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mini Course Strip */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    {featuredCourses.slice(1, 3).map((course) => (
                      <div
                        key={course.id}
                        className="rounded-2xl bg-[#E8F8FC] border border-[#C1ECF5] p-3.5"
                      >
                        <p className="text-[11px] font-bold text-[#1E8EA6]">{course.category}</p>
                        <p className="text-xs font-bold text-[#18243A] mt-2">{course.title}</p>
                        <p className="text-[11px] text-[#64748B] mt-0.5">
                          {course.lessons?.length || 0} lessons
                        </p>
                      </div>
                    ))}
                    {featuredCourses.length < 2 && (
                      <p className="col-span-2 rounded-2xl bg-[#F7F8FC] border border-[#E5EAF2] p-3.5 text-xs text-[#64748B]">
                        Courses published by instructors will appear here.
                      </p>
                    )}
                  </div>
                </div>

                {/* Floating Stat Pill Top Right */}
                <div className="hidden sm:flex items-center gap-3 rounded-2xl bg-white border border-[#E5EAF2] shadow-card px-4 py-3 absolute -top-5 -right-6">
                  <div className="w-10 h-10 rounded-xl bg-[#E5F8F4] text-[#0FAF9A] flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#18243A]">Courses Published</p>
                    <p className="text-[11px] text-[#64748B]">{courses.length} available</p>
                  </div>
                </div>

                {/* Floating Teacher Pill Bottom Left */}
                <div className="hidden sm:flex items-center gap-3 rounded-2xl bg-white border border-[#E5EAF2] shadow-card px-4 py-3 absolute -bottom-5 -left-6">
                  <Avatar
                    name={showcaseCourse?.teacherName || 'LearnSpace Instructor'}
                    color={showcaseCourse?.teacherAvatarColor || '#0FAF9A'}
                    size="sm"
                  />
                  <div>
                    <p className="text-xs font-extrabold text-[#18243A]">
                      {showcaseCourse?.teacherName || 'LearnSpace Instructor'}
                    </p>
                    <p className="text-[11px] text-[#64748B]">Course instructor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Published Courses',
              value: courses.length,
              sub: 'Available in the course catalog',
              bg: 'bg-white border-[#E5EAF2]',
              accent: 'text-[#6C4CF1]',
            },
            {
              label: 'Instructors',
              value: instructorCount,
              sub: 'Teaching on LearnSpace',
              bg: 'bg-[#E5F8F4] border-[#BEECE3]',
              accent: 'text-[#0FAF9A]',
            },
            {
              label: 'Lessons',
              value: lessonCount,
              sub: 'Published across all courses',
              bg: 'bg-[#FFF6E5] border-[#FCE1AD]',
              accent: 'text-[#D9820B]',
            },
            {
              label: 'Enrollments',
              value: enrollmentCount,
              sub: 'Across published courses',
              bg: 'bg-[#E8F8FC] border-[#C1ECF5]',
              accent: 'text-[#1E8EA6]',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border p-5 shadow-soft ${stat.bg}`}
            >
              <p className={`text-2xl sm:text-3xl font-extrabold ${stat.accent}`}>{stat.value}</p>
              <p className="text-sm font-bold text-[#18243A] mt-1">{stat.label}</p>
              <p className="text-xs text-[#64748B] mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section id="featured-courses" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#6C4CF1]">
              Curated Curriculum
            </span>
            <h2 className="text-3xl font-extrabold text-[#18243A] mt-1">
              Featured Courses on LearnSpace
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5 max-w-2xl">
              Jump into high-impact courses crafted by industry practitioners and university educators.
            </p>
          </div>
          <Button variant="secondary" onClick={handleExplore}>
            Browse All Courses <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => {
            const cat = getCategoryStyle(course.category);
            const diff = getDifficultyStyle(course.difficulty);
            return (
              <div
                key={course.id}
                onClick={handleExplore}
                className="cursor-pointer group rounded-2xl bg-white border border-[#E5EAF2] shadow-soft card-hover overflow-hidden flex flex-col"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-44 object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold border ${cat.bg} ${cat.text} ${cat.border}`}
                  >
                    {course.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold ${diff.bg} ${diff.text}`}>
                      {course.difficulty}
                    </span>
                    <span className="text-[#64748B] font-medium inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#6C4CF1]" />
                      {course.lessons.length} lessons
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#18243A] group-hover:text-[#6C4CF1] transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#E5EAF2]/70 mt-4">
                    <div className="flex items-center gap-2">
                      <Avatar
                        name={course.teacherName}
                        color={course.teacherAvatarColor}
                        size="xs"
                      />
                      <span className="text-xs font-semibold text-[#18243A]">
                        {course.teacherName}
                      </span>
                    </div>
                    <span className="text-xs text-[#64748B] inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {getCourseEnrolmentCount(course).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why LearnSpace? */}
      <section id="about" className="bg-white border-y border-[#E5EAF2] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0FAF9A]">
              Why LearnSpace?
            </span>
            <h2 className="text-3xl font-extrabold text-[#18243A] mt-1">
              Designed for Focus, Clarity &amp; Momentum
            </h2>
            <p className="text-sm text-[#64748B] mt-2">
              Every detail of LearnSpace helps students stay consistent and gives teachers tools to
              craft unforgettable courses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Zap,
                title: 'Distraction-Free Player',
                desc: 'Clean lesson workspace with structured notes, video framing, and instant progress checkmarks.',
                bg: 'bg-[#F0EBFF]/75 border-[#DDD3FE]',
                iconBg: 'bg-[#6C4CF1]',
              },
              {
                icon: TrendingUp,
                title: 'Visual Progress Tracking',
                desc: 'See completed vs. remaining lessons across every enrolled course with dynamic charts.',
                bg: 'bg-[#E5F8F4]/80 border-[#BEECE3]',
                iconBg: 'bg-[#0FAF9A]',
              },
              {
                icon: GraduationCap,
                title: 'Creator Studio for Teachers',
                desc: 'Publish courses, organize lessons, and track student completion from a dedicated studio.',
                bg: 'bg-[#FFF0ED]/80 border-[#FFD4CE]',
                iconBg: 'bg-[#FF7A6B]',
              },
              {
                icon: Layers,
                title: 'Seamless Role Experience',
                desc: 'Tailored dashboards for learners and instructors with instant role onboarding.',
                bg: 'bg-[#E8F8FC]/80 border-[#C1ECF5]',
                iconBg: 'bg-[#29B6D1]',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`rounded-2xl border p-6 card-hover ${item.bg}`}>
                  <div
                    className={`w-12 h-12 rounded-2xl ${item.iconBg} text-white flex items-center justify-center mb-4 shadow-sm`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#18243A]">{item.title}</h3>
                  <p className="text-xs text-[#64748B] mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#6C4CF1]">
            How It Works
          </span>
          <h2 className="text-3xl font-extrabold text-[#18243A] mt-1">
            Start Learning or Teaching in Minutes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Choose Your Role',
              desc: 'Sign up as a Student to master new skills, or as a Teacher to launch your own interactive courses.',
              color: 'text-[#6C4CF1] bg-[#F0EBFF]',
            },
            {
              step: '02',
              title: 'Enroll or Publish Curriculum',
              desc: 'Browse curated categories or build structured modules with rich formatted lesson content.',
              color: 'text-[#0FAF9A] bg-[#E5F8F4]',
            },
            {
              step: '03',
              title: 'Track Real-Time Progress',
              desc: 'Mark lessons complete, watch completion rings climb, and celebrate every milestone.',
              color: 'text-[#FF7A6B] bg-[#FFF0ED]',
            },
          ].map((step) => (
            <div
              key={step.step}
              className="rounded-2xl bg-white border border-[#E5EAF2] p-6 shadow-soft"
            >
              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-xl text-sm font-extrabold ${step.color}`}
              >
                {step.step}
              </span>
              <h3 className="text-lg font-bold text-[#18243A] mt-4">{step.title}</h3>
              <p className="text-sm text-[#64748B] mt-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#6C4CF1] via-[#8B5CF6] to-[#0FAF9A] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-card">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Ready to transform how you learn &amp; teach?
            </h2>
            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl">
              Create an account to explore courses or publish your first lesson.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/signup">
              <Button className="bg-white text-[#6C4CF1] hover:bg-slate-50" size="lg">
                Create Free Account
              </Button>
            </Link>
            <Link to="/login">
              <Button
                variant="outline"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20"
                size="lg"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-3">
              <Logo />
              <p className="text-sm text-[#64748B] max-w-sm leading-relaxed">
                A colourful, modern Learning Management System built for curious learners and
                dedicated educators.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#18243A] mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-[#64748B]">
                <li>
                  <a href="#featured-courses" className="hover:text-[#6C4CF1]">
                    Explore Courses
                  </a>
                </li>
                <li>
                  <Link to="/login" className="hover:text-[#6C4CF1]">
                    Student Portal
                  </Link>
                </li>
                <li>
                  <Link to="/signup?role=teacher" className="hover:text-[#6C4CF1]">
                    Teacher Studio
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#18243A] mb-3">Account</h4>
              <ul className="space-y-2 text-sm text-[#64748B]">
                <li>
                  <Link to="/login" className="hover:text-[#6C4CF1]">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="hover:text-[#6C4CF1]">
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-[#E5EAF2] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
            <p>© {new Date().getFullYear()} LearnSpace LMS. Crafted for modern education.</p>
            <p>Phase 1 Frontend Interactive Preview</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
