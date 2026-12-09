import React, { useState } from 'react';
import { Briefcase, Calendar, Edit3, Mail, Save, User, X } from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';
import { formatDate } from '../../utils/helpers';

export default function TeacherProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { courses } = useLMS();
  const { addToast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [title, setTitle] = useState(currentUser?.title || '');
  const [bio, setBio] = useState(currentUser?.bio || '');

  const createdCoursesCount = courses.filter((c) => c.teacherId === currentUser?.id).length;

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      addToast('Name and email cannot be empty.', 'error');
      return;
    }
    try {
      const updated = await updateProfile({
        name: name.trim(),
        email: email.trim(),
        title: title.trim(),
        bio: bio.trim(),
      });
      setName(updated.name);
      setEmail(updated.email);
      addToast('Teacher profile updated!');
      setIsEditing(false);
    } catch (updateError) {
      addToast(updateError.message, 'error');
    }
  };

  const handleCancel = () => {
    setName(currentUser?.name || '');
    setEmail(currentUser?.email || '');
    setTitle(currentUser?.title || '');
    setBio(currentUser?.bio || '');
    setIsEditing(false);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">Teacher Profile</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Manage your instructor bio and public teaching credentials.
        </p>
      </div>

      <div className="rounded-3xl bg-white border border-[#E5EAF2] shadow-card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-[#18243A] via-[#6C4CF1] to-[#0FAF9A]" />

        <div className="px-6 sm:px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 mb-6">
            <div className="flex items-end gap-4">
              <Avatar
                name={currentUser?.name}
                color={currentUser?.avatarColor || '#0FAF9A'}
                size="xl"
                className="ring-4 ring-white"
              />
              <div className="pb-1">
                <h2 className="text-xl font-extrabold text-[#18243A]">{currentUser?.name}</h2>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <Badge tone="teal">Teacher</Badge>
                  <span className="text-xs text-[#64748B] inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Joined {formatDate(currentUser?.joinedAt)}
                  </span>
                </div>
              </div>
            </div>

            {!isEditing && (
              <Button variant="secondary" size="sm" onClick={() => setIsEditing(true)}>
                <Edit3 className="w-4 h-4" />
                <span>Edit Profile</span>
              </Button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  icon={User}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  icon={Mail}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <Input
                label="Instructor Title"
                icon={Briefcase}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Senior Software Architect & Educator"
              />

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#18243A]">Bio</label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full rounded-xl border border-[#E5EAF2] bg-white px-4 py-2.5 text-sm text-[#18243A] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
                  placeholder="Share your teaching background and specialties..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button variant="outline" onClick={handleCancel}>
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </Button>
                <Button type="submit" variant="teal">
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#F7F8FC] border border-[#E5EAF2] p-4">
                  <p className="text-xs font-semibold text-[#64748B]">Email</p>
                  <p className="text-sm font-bold text-[#18243A] mt-1 break-all">
                    {currentUser?.email}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#E5F8F4]/70 border border-[#BEECE3] p-4">
                  <p className="text-xs font-semibold text-[#0FAF9A]">Title</p>
                  <p className="text-sm font-bold text-[#18243A] mt-1">
                    {currentUser?.title || 'Not set'}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F0EBFF]/70 border border-[#DDD3FE] p-4">
                  <p className="text-xs font-semibold text-[#6C4CF1]">Published Courses</p>
                  <p className="text-sm font-bold text-[#18243A] mt-1">
                    {createdCoursesCount} courses
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F8FC] border border-[#E5EAF2] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                  Instructor Bio
                </p>
                <p className="text-sm text-[#18243A] leading-relaxed">
                  {currentUser?.bio || 'No bio added yet.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
