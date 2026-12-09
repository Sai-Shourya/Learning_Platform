import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  BookOpen,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import Logo from '../../components/common/Logo';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'teacher' ? 'teacher' : 'student';

  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await login({ email, password });
      if (user.role !== role) {
        setRole(user.role);
      }
      addToast(`Welcome back, ${user.name}!`);
      navigate(user.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard');
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRoleSelect = (nextRole) => {
    setRole(nextRole);
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block">
            <Logo />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A] mt-5">
            Welcome to your learning space
          </h1>
          <p className="text-sm text-[#64748B] mt-1.5">
            Choose your account type to continue.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E5EAF2] shadow-card p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-bold text-[#18243A]">I&apos;m signing in as a...</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleRoleSelect('student')}
                aria-pressed={role === 'student'}
                className={`relative rounded-2xl border-2 p-4 text-left transition-all ${
                  role === 'student'
                    ? 'border-[#6C4CF1] bg-[#F0EBFF]/70 shadow-sm'
                    : 'border-[#E5EAF2] hover:border-[#DDD3FE]'
                }`}
              >
                {role === 'student' && (
                  <CheckCircle2 className="absolute right-3 top-3 w-5 h-5 text-[#6C4CF1]" />
                )}
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0EBFF] text-[#6C4CF1]">
                  <BookOpen className="w-5 h-5" />
                </span>
                <span className="mt-3 block text-sm font-extrabold text-[#18243A]">Student</span>
                <span className="mt-1 block text-xs leading-relaxed text-[#64748B]">
                  Pick up where you left off and explore courses.
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect('teacher')}
                aria-pressed={role === 'teacher'}
                className={`relative rounded-2xl border-2 p-4 text-left transition-all ${
                  role === 'teacher'
                    ? 'border-[#0FAF9A] bg-[#E5F8F4]/80 shadow-sm'
                    : 'border-[#E5EAF2] hover:border-[#BEECE3]'
                }`}
              >
                {role === 'teacher' && (
                  <CheckCircle2 className="absolute right-3 top-3 w-5 h-5 text-[#0FAF9A]" />
                )}
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F8F4] text-[#0FAF9A]">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <span className="mt-3 block text-sm font-extrabold text-[#18243A]">Teacher</span>
                <span className="mt-1 block text-xs leading-relaxed text-[#64748B]">
                  Manage your courses and support your learners.
                </span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl bg-[#FFF0ED] border border-[#FFD4CE] px-4 py-3 text-xs font-semibold text-[#B43B2E]">
                {error}
              </div>
            )}

            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="text-[#64748B] hover:text-[#18243A] p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            <div className="flex justify-end text-xs">
              <button
                type="button"
                onClick={() => addToast('Password reset is not available yet.', 'info')}
                className="font-semibold text-[#6C4CF1] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              <span>{isSubmitting ? 'Signing in...' : `Sign in as ${role}`}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-[#64748B]">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="font-bold text-[#6C4CF1] hover:underline">
              Create one now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
