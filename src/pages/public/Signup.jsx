import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import Logo from '../../components/common/Logo';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Signup() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'teacher' ? 'teacher' : 'student';

  const { signup } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await signup({ name, email, password, role });
      addToast(`Welcome to LearnSpace, ${user.name}!`);
      navigate(user.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard');
    } catch (signupError) {
      setError(signupError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block">
            <Logo />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A] mt-5">
            Create Your LearnSpace Account
          </h1>
          <p className="text-sm text-[#64748B] mt-1.5">
            Choose your learning role and get started in seconds.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E5EAF2] shadow-card p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="rounded-xl bg-[#FFF0ED] border border-[#FFD4CE] px-4 py-3 text-xs font-semibold text-[#B43B2E]">
                {error}
              </div>
            )}

            {/* Role Selection Cards */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-[#18243A]">
                Select Your Role
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`relative text-left rounded-2xl border-2 p-4 transition-all ${
                    role === 'student'
                      ? 'border-[#6C4CF1] bg-[#F0EBFF]/75 shadow-sm'
                      : 'border-[#E5EAF2] bg-white hover:border-[#DDD3FE]'
                  }`}
                >
                  {role === 'student' && (
                    <CheckCircle2 className="w-5 h-5 text-[#6C4CF1] absolute top-3.5 right-3.5" />
                  )}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                      role === 'student'
                        ? 'bg-[#6C4CF1] text-white'
                        : 'bg-[#F0EBFF] text-[#6C4CF1]'
                    }`}
                  >
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-extrabold text-[#18243A]">I&apos;m a Student</p>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    Discover courses, complete interactive lessons, and track your growth.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`relative text-left rounded-2xl border-2 p-4 transition-all ${
                    role === 'teacher'
                      ? 'border-[#0FAF9A] bg-[#E5F8F4]/80 shadow-sm'
                      : 'border-[#E5EAF2] bg-white hover:border-[#BEECE3]'
                  }`}
                >
                  {role === 'teacher' && (
                    <CheckCircle2 className="w-5 h-5 text-[#0FAF9A] absolute top-3.5 right-3.5" />
                  )}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                      role === 'teacher'
                        ? 'bg-[#0FAF9A] text-white'
                        : 'bg-[#E5F8F4] text-[#0FAF9A]'
                    }`}
                  >
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-extrabold text-[#18243A]">I&apos;m a Teacher</p>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    Create courses, author rich lessons, and monitor student progress.
                  </p>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                icon={User}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Taylor"
                required
              />
              <Input
                label="Email Address"
                type="email"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@example.com"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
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
              <Input
                label="Confirm Password"
                type={showPassword ? 'text' : 'password'}
                icon={Lock}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                required
              />
            </div>

            <Button
              type="submit"
              variant={role === 'teacher' ? 'teal' : 'primary'}
              className="w-full"
              size="lg"
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting
                  ? 'Creating account...'
                  : `Continue as ${role === 'teacher' ? 'Teacher' : 'Student'}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-[#64748B] mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#6C4CF1] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
