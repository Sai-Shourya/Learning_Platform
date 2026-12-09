import React, { useRef, useState } from 'react';
import { ImagePlus, Upload, X, Tag } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import { COURSE_CATEGORIES, DIFFICULTY_LEVELS } from '../../data/courseOptions';
import { THUMBNAIL_PRESETS } from '../../utils/thumbnails';

export default function CourseForm({
  initialData,
  submitLabel = 'Create Course',
  onSubmit,
  onCancel,
}) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [thumbnail, setThumbnail] = useState(
    initialData?.thumbnail || THUMBNAIL_PRESETS[0].url
  );
  const [category, setCategory] = useState(initialData?.category || COURSE_CATEGORIES[0]);
  const [difficulty, setDifficulty] = useState(initialData?.difficulty || DIFFICULTY_LEVELS[0]);
  const [tagsText, setTagsText] = useState((initialData?.tags || []).join(', '));
  const [dragOver, setDragOver] = useState(false);
  const [errors, setErrors] = useState({});

  const fileInputRef = useRef(null);

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setThumbnail(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    handleImageFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = 'Course title is required.';
    if (!description.trim()) nextErrors.description = 'Course description is required.';
    if (!thumbnail) nextErrors.thumbnail = 'Please select or upload a course thumbnail.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      thumbnail,
      category,
      difficulty,
      tags: parsedTags,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Course Info */}
        <div className="lg:col-span-7 space-y-5 rounded-3xl bg-white border border-[#E5EAF2] p-6 sm:p-8 shadow-soft">
          <Input
            label="Course Title *"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
            }}
            placeholder="e.g., Modern TypeScript & GraphQL APIs"
            error={errors.title}
          />

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[#18243A]">
              Course Description *
            </label>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
              }}
              placeholder="Describe what students will learn, key outcomes, and prerequisites..."
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#18243A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
                errors.description
                  ? 'border-[#FF7A6B] focus:border-[#FF7A6B] focus:ring-[#FF7A6B]/20'
                  : 'border-[#E5EAF2] focus:border-[#6C4CF1] focus:ring-[#6C4CF1]/15'
              }`}
            />
            {errors.description && (
              <p className="text-xs font-medium text-[#E55342]">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#18243A]">
                Course Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#E5EAF2] bg-white px-4 py-2.5 text-sm font-medium text-[#18243A] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
              >
                {COURSE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#18243A]">
                Difficulty Level
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full rounded-xl border border-[#E5EAF2] bg-white px-4 py-2.5 text-sm font-medium text-[#18243A] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
              >
                {DIFFICULTY_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Input
            label="Optional Tags (comma-separated)"
            icon={Tag}
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            placeholder="React, Hooks, Architecture, UI"
          />
        </div>

        {/* Right Column: Thumbnail Upload & Preview */}
        <div className="lg:col-span-5 space-y-5 rounded-3xl bg-white border border-[#E5EAF2] p-6 sm:p-8 shadow-soft">
          <div>
            <h3 className="text-sm font-bold text-[#18243A]">Course Thumbnail</h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Upload a custom image or choose a LearnSpace cover preset.
            </p>
          </div>

          {/* Preview */}
          <div className="relative rounded-2xl overflow-hidden border border-[#E5EAF2] bg-[#F7F8FC] aspect-video">
            <img
              src={thumbnail}
              alt="Course thumbnail preview"
              className="w-full h-full object-cover"
            />
            {thumbnail && (
              <button
                type="button"
                onClick={() => setThumbnail(THUMBNAIL_PRESETS[0].url)}
                className="absolute top-2.5 right-2.5 p-1.5 rounded-xl bg-white/90 text-[#18243A] hover:bg-white shadow-sm"
                title="Reset thumbnail"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Drag & Drop Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
              dragOver
                ? 'border-[#6C4CF1] bg-[#F0EBFF]/60'
                : 'border-[#CBD5E1] bg-[#F7F8FC] hover:border-[#6C4CF1] hover:bg-[#F0EBFF]/30'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageFile(e.target.files?.[0])}
            />
            <div className="w-10 h-10 rounded-xl bg-[#F0EBFF] text-[#6C4CF1] flex items-center justify-center mx-auto mb-2.5">
              <Upload className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-[#18243A]">
              Drag &amp; drop an image here, or click to browse
            </p>
            <p className="text-[11px] text-[#64748B] mt-1">PNG, JPG, or SVG up to 5MB</p>
          </div>

          {/* Preset Covers */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
              <ImagePlus className="w-3.5 h-3.5" />
              <span>Quick Colourful Presets</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {THUMBNAIL_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setThumbnail(preset.url)}
                  className={`rounded-xl overflow-hidden border-2 transition-all aspect-video ${
                    thumbnail === preset.url
                      ? 'border-[#6C4CF1] ring-2 ring-[#6C4CF1]/20'
                      : 'border-transparent hover:border-[#CBD5E1]'
                  }`}
                  title={preset.label}
                >
                  <img
                    src={preset.url}
                    alt={preset.label}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" size="lg">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
