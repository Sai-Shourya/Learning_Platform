import React, { useRef, useState } from 'react';
import {
  Bold,
  Clock,
  Eye,
  Heading2,
  Link2,
  List,
  ListOrdered,
  Video,
} from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import LessonContent from './LessonContent';

export default function LessonForm({
  initialData,
  defaultOrder = 1,
  submitLabel = 'Save Lesson',
  onSubmit,
  onCancel,
}) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [content, setContent] = useState(
    initialData?.content ||
      `## Lesson Overview\n\nIntroduce the key concepts learners will master in this lesson.\n\n- Key concept one\n- Key concept two\n\n### Action Steps\n1. Read through the core explanation.\n2. Apply the pattern in your own project.`
  );
  const [videoUrl, setVideoUrl] = useState(initialData?.videoUrl || '');
  const [duration, setDuration] = useState(initialData?.duration || '15 min');
  const [order, setOrder] = useState(initialData?.order ?? defaultOrder);
  const [previewMode, setPreviewMode] = useState(false);
  const [errors, setErrors] = useState({});

  const textareaRef = useRef(null);

  const insertSnippet = (snippet) => {
    const el = textareaRef.current;
    if (!el) {
      setContent((prev) => `${prev}\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = content.slice(0, start) + snippet + content.slice(end);
    setContent(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = 'Lesson title is required.';
    if (!description.trim()) nextErrors.description = 'Lesson description is required.';
    if (!content.trim()) nextErrors.content = 'Lesson content is required.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      content: content.trim(),
      videoUrl: videoUrl.trim(),
      duration: duration.trim() || '15 min',
      order: Number(order) || 1,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-3xl bg-white border border-[#E5EAF2] p-6 sm:p-8 shadow-soft space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8">
            <Input
              label="Lesson Title *"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((p) => ({ ...p, title: '' }));
              }}
              placeholder="e.g., Understanding Custom React Hooks"
              error={errors.title}
            />
          </div>

          <div className="md:col-span-2">
            <Input
              label="Lesson Order"
              type="number"
              min={1}
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <Input
              label="Duration"
              icon={Clock}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="18 min"
            />
          </div>
        </div>

        <Input
          label="Lesson Description *"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((p) => ({ ...p, description: '' }));
          }}
          placeholder="Concise summary of what this lesson covers..."
          error={errors.description}
        />

        <Input
          label="Optional Video URL"
          icon={Video}
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="https://learnspace.example/videos/lesson-1"
        />

        {/* Rich Content Editor */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="block text-sm font-semibold text-[#18243A]">
              Lesson Content *
            </label>
            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                previewMode
                  ? 'bg-[#6C4CF1] text-white'
                  : 'bg-[#F0EBFF] text-[#6C4CF1] hover:bg-[#E4DBFF]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{previewMode ? 'Back to Editor' : 'Preview Content'}</span>
            </button>
          </div>

          {/* Formatting Toolbar */}
          {!previewMode && (
            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-t-2xl border border-b-0 border-[#E5EAF2] bg-[#F7F8FC]">
              <button
                type="button"
                onClick={() => insertSnippet('\n## Heading\n')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#18243A] hover:bg-white transition-colors"
                title="Insert Heading"
              >
                <Heading2 className="w-3.5 h-3.5 text-[#6C4CF1]" />
                <span>Heading</span>
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('**bold text**')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#18243A] hover:bg-white transition-colors"
                title="Insert Bold"
              >
                <Bold className="w-3.5 h-3.5 text-[#6C4CF1]" />
                <span>Bold</span>
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('\n- Bullet item\n- Another item\n')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#18243A] hover:bg-white transition-colors"
                title="Insert Bullet List"
              >
                <List className="w-3.5 h-3.5 text-[#0FAF9A]" />
                <span>Bullets</span>
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('\n1. First step\n2. Second step\n')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#18243A] hover:bg-white transition-colors"
                title="Insert Numbered List"
              >
                <ListOrdered className="w-3.5 h-3.5 text-[#29B6D1]" />
                <span>Numbered</span>
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('[Resource Link](https://react.dev)')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#18243A] hover:bg-white transition-colors"
                title="Insert Link"
              >
                <Link2 className="w-3.5 h-3.5 text-[#FF7A6B]" />
                <span>Link</span>
              </button>
            </div>
          )}

          {previewMode ? (
            <div className="rounded-2xl border border-[#E5EAF2] bg-[#F7F8FC]/60 p-6 min-h-[260px]">
              <LessonContent content={content} />
            </div>
          ) : (
            <textarea
              ref={textareaRef}
              rows={11}
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errors.content) setErrors((p) => ({ ...p, content: '' }));
              }}
              className={`w-full rounded-b-2xl border bg-white px-4 py-3 text-sm font-mono text-[#18243A] leading-relaxed focus:outline-none focus:ring-2 ${
                errors.content
                  ? 'border-[#FF7A6B] focus:border-[#FF7A6B] focus:ring-[#FF7A6B]/20'
                  : 'border-[#E5EAF2] focus:border-[#6C4CF1] focus:ring-[#6C4CF1]/15'
              }`}
              placeholder="Write your lesson content using headings, paragraphs, lists, and links..."
            />
          )}
          {errors.content && (
            <p className="text-xs font-medium text-[#E55342]">{errors.content}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="teal" size="lg">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
