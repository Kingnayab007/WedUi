'use client';

import { useRef, useState } from 'react';
import {
  ImagePlus,
  LayoutGrid,
  Link2,
  Trash2,
  X,
} from 'lucide-react';
import type { GalleryPhoto } from '@/lib/templates/collection-content';
import { RevealBlock } from './ScrollChoreography';

type GalleryLayout = 'arched' | 'masonry' | 'polaroid';

interface PhotoGallerySectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  starterPhotos: GalleryPhoto[];
  palette: {
    bgSurface: string;
    bgElevated: string;
    textPrimary: string;
    textSecondary: string;
    accentPrimary: string;
    textOnAccent: string;
    borderSubtle: string;
  };
  displayFontCss: string;
  isCompact?: boolean;
}

export function PhotoGallerySection({
  eyebrow,
  title,
  subtitle,
  starterPhotos,
  palette,
  displayFontCss,
  isCompact = false,
}: PhotoGallerySectionProps) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(starterPhotos);
  const [layout, setLayout] = useState<GalleryLayout>('arched');
  const [urlInput, setUrlInput] = useState('');
  const [showUrlForm, setShowUrlForm] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const added: GalleryPhoto[] = files.map((file, idx) => ({
      id: `upload-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
    }));
    setPhotos((prev) => [...added, ...prev]);
    e.target.value = '';
  };

  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed.startsWith('http')) return;
    setPhotos((prev) => [
      { id: `url-${Date.now()}`, url: trimmed, caption: 'Custom Photo' },
      ...prev,
    ]);
    setUrlInput('');
    setShowUrlForm(false);
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <RevealBlock className="text-center">
        <p
          className="text-[11px] font-bold uppercase tracking-[0.28em]"
          style={{ color: palette.accentPrimary }}
        >
          {eyebrow}
        </p>
        <h3
          className="mt-2 text-3xl font-semibold sm:text-5xl"
          style={{ fontFamily: displayFontCss }}
        >
          {title}
        </h3>
        <p
          className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed"
          style={{ color: palette.textSecondary }}
        >
          {subtitle}
        </p>

        {/* Photo Options Control Bar */}
        <div
          className="mt-7 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border p-2"
          style={{
            backgroundColor: palette.bgSurface,
            borderColor: palette.borderSubtle,
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFiles}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: palette.accentPrimary,
              color: palette.textOnAccent,
            }}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            Upload Photos
          </button>

          <button
            type="button"
            onClick={() => setShowUrlForm((v) => !v)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold cursor-pointer"
            style={{
              borderColor: palette.borderSubtle,
              backgroundColor: palette.bgElevated,
              color: palette.textPrimary,
            }}
          >
            <Link2 className="h-3.5 w-3.5" />
            Add URL
          </button>

          <span className="hidden h-5 w-px sm:inline-block" style={{ backgroundColor: palette.borderSubtle }} />

          <div className="flex items-center gap-1">
            <LayoutGrid className="ml-1 h-3.5 w-3.5 opacity-60" />
            {(
              [
                ['arched', 'Arched'],
                ['masonry', 'Masonry'],
                ['polaroid', 'Polaroid'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setLayout(id)}
                className="min-h-[34px] rounded-full px-3 text-[11px] font-semibold transition cursor-pointer"
                style={
                  layout === id
                    ? {
                        backgroundColor: palette.textPrimary,
                        color: palette.bgSurface,
                      }
                    : { color: palette.textSecondary }
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Optional URL Paste Bar */}
        {showUrlForm && (
          <form
            onSubmit={handleAddUrl}
            className="mx-auto mt-3 flex max-w-md items-center gap-2 rounded-xl border p-1.5"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.borderSubtle,
            }}
          >
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Paste an https:// image URL…"
              className="h-9 flex-1 bg-transparent px-2.5 text-xs outline-none"
              required
            />
            <button
              type="submit"
              className="h-9 rounded-lg px-4 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: palette.accentPrimary,
                color: palette.textOnAccent,
              }}
            >
              Add
            </button>
          </form>
        )}
      </RevealBlock>

      {/* Gallery Grid */}
      <div
        className={`mt-9 grid gap-5 ${
          isCompact
            ? 'grid-cols-1'
            : layout === 'polaroid'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {photos.map((photo, idx) => {
          const tiltClass =
            layout === 'polaroid'
              ? idx % 3 === 0
                ? '-rotate-1'
                : idx % 3 === 1
                ? 'rotate-1'
                : '-rotate-0.5'
              : '';

          return (
            <RevealBlock key={photo.id} delayMs={(idx % 6) * 70} direction="scale">
              <div
                className={`group relative overflow-hidden border transition duration-300 hover:-translate-y-1 hover:shadow-xl ${tiltClass} ${
                  layout === 'arched'
                    ? 'rounded-t-[999px] rounded-b-2xl p-2'
                    : layout === 'polaroid'
                    ? 'rounded-md bg-white p-3 pb-11 shadow-md'
                    : 'rounded-2xl'
                }`}
                style={{
                  backgroundColor: layout === 'polaroid' ? '#FFFFFF' : palette.bgSurface,
                  borderColor: layout === 'polaroid' ? '#E5DED2' : palette.borderSubtle,
                }}
              >
                <div
                  onClick={() => setLightboxPhoto(photo)}
                  className={`relative cursor-zoom-in overflow-hidden ${
                    layout === 'arched'
                      ? 'aspect-[4/5] rounded-t-[999px] rounded-b-xl'
                      : layout === 'masonry'
                      ? idx % 2 === 0
                        ? 'aspect-[4/5]'
                        : 'aspect-[4/3]'
                      : 'aspect-square'
                  }`}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Caption */}
                <p
                  className={`mt-2.5 truncate px-1 text-center text-xs font-medium ${
                    layout === 'polaroid' ? 'text-[#2C241E]' : ''
                  }`}
                  style={layout === 'polaroid' ? undefined : { color: palette.textSecondary }}
                >
                  {photo.caption}
                </p>

                {/* Remove photo button */}
                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white opacity-0 transition group-hover:opacity-100 cursor-pointer"
                  title="Remove photo"
                  aria-label="Remove photo"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </RevealBlock>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[90vh] max-w-3xl text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxPhoto.url}
              alt={lightboxPhoto.caption}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-sm font-medium text-white/90">{lightboxPhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
