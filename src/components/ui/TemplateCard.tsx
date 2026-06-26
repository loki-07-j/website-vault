import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Eye, Download, Clock } from 'lucide-react'
import type { Template } from '../../data/templates'

interface TemplateCardProps {
  template: Template
  index?: number
}

/* Virtual viewport the iframe renders at, then scaled down to fit the card.
   Matches the card's 4:3 aspect ratio so the preview fills edge-to-edge. */
const PREVIEW_W = 1280
const PREVIEW_H = 960

function LivePreview({ url, accentColor }: { url: string; accentColor: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [scale, setScale] = useState(0)

  /* Scale the iframe to the live width of the card so it always fills the area,
     on first paint and on every resize (responsive grid / window changes). */
  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return
    const update = () => setScale(el.clientWidth / PREVIEW_W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={wrapperRef} className="absolute inset-0 overflow-hidden bg-black">
      {/* Shimmer placeholder while iframe loads */}
      {!loaded && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)`,
          }}
        >
          <div
            className="absolute inset-0 animate-pulse"
            style={{ background: `radial-gradient(ellipse 60% 40% at 50% 30%, ${accentColor}12 0%, transparent 70%)` }}
          />
        </div>
      )}
      {scale > 0 && (
        <iframe
          src={url}
          title="Template preview"
          tabIndex={-1}
          onLoad={() => setLoaded(true)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${PREVIEW_W}px`,
            height: `${PREVIEW_H}px`,
            border: 'none',
            overflow: 'hidden',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            pointerEvents: 'none',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
        />
      )}
    </div>
  )
}

export default function TemplateCard({ template, index = 0 }: TemplateCardProps) {
  const isAvailable = template.status === 'available'

  return (
    <motion.div
      className="card-vault group overflow-hidden flex flex-col"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Preview area */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>

        {isAvailable && template.livePreviewUrl ? (
          <LivePreview url={template.livePreviewUrl} accentColor={template.accentColor} />
        ) : (
          /* Fake simulated preview for coming-soon */
          <div
            className="absolute inset-0 flex flex-col"
            style={{ background: template.previewColor, opacity: 0.55 }}
          >
            <div
              className="flex items-center justify-between px-4 py-3 border-b"
              style={{ borderColor: `${template.accentColor}20` }}
            >
              <div className="w-16 h-2 rounded-full" style={{ background: template.accentColor, opacity: 0.5 }} />
              <div className="flex gap-2">
                {[0,1,2].map(i => <div key={i} className="w-6 h-1.5 rounded-full bg-white/20" />)}
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center px-6 gap-3">
              <div className="w-3/4 h-3 rounded-full bg-white/40" />
              <div className="w-1/2 h-2 rounded-full bg-white/20" />
              <div className="mt-3 w-24 h-6 rounded-lg" style={{ background: template.accentColor, opacity: 0.4 }} />
            </div>
            <div className="px-4 pb-4 grid grid-cols-3 gap-2">
              {[0,1,2].map(i => (
                <div
                  key={i}
                  className="h-10 rounded-lg"
                  style={{ background: `${template.accentColor}0d`, border: `1px solid ${template.accentColor}18` }}
                />
              ))}
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `radial-gradient(ellipse 60% 40% at 50% 30%, ${template.accentColor}10 0%, transparent 70%)` }}
            />
          </div>
        )}

        {/* Hover overlay — available only */}
        {isAvailable && (
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
            <Link
              to={`/preview/${template.slug}`}
              className="btn-primary text-xs px-4 py-2"
              onClick={e => e.stopPropagation()}
            >
              <Eye size={14} />
              Preview
            </Link>
            <a
              href={template.downloadUrl}
              className="btn-secondary text-xs px-4 py-2"
              onClick={e => e.stopPropagation()}
            >
              <Download size={14} />
              Download
            </a>
          </div>
        )}

        {/* Coming soon overlay */}
        {!isAvailable && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2"
            style={{ background: 'rgb(0 0 0 / 0.55)' }}
          >
            <Clock size={22} style={{ color: '#a8a8b8' }} />
            <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: '#a8a8b8' }}>
              Coming Soon
            </span>
          </div>
        )}

        {/* Tier badge — hidden for now */}

        {isAvailable && template.featured && (
          <div
            className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
            style={{
              background: 'rgba(201,168,76,0.15)',
              color: '#c9a84c',
              border: '1px solid rgba(201,168,76,0.3)',
            }}
          >
            Featured
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div>
          <p
            className="text-[11px] font-medium tracking-wide"
            style={{ color: isAvailable ? template.accentColor : '#555' }}
          >
            {template.industry}
          </p>
          <h3
            className="font-bold text-base leading-snug mt-0.5"
            style={{ color: isAvailable ? '#fff' : '#555' }}
          >
            {template.name}
          </h3>
          <p className="text-vault-muted text-xs mt-1 leading-relaxed line-clamp-2">
            {isAvailable
              ? template.description
              : 'This template is currently in development. Check back soon.'}
          </p>
        </div>

        {/* Stack tags — hidden for now */}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-auto pt-3 border-t border-vault-border">
          {isAvailable ? (
            <>
              <Link
                to={`/preview/${template.slug}`}
                className="flex-1 btn-secondary text-xs py-2 text-center"
              >
                <Eye size={13} />
                Preview
              </Link>
              <a
                href={template.downloadUrl}
                className="flex-1 btn-primary text-xs py-2 text-center"
              >
                <Download size={13} />
                Download
              </a>
            </>
          ) : (
            <div
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded text-[11px] font-medium"
              style={{ background: '#1a1a1f', color: '#444', border: '1px solid #222', cursor: 'default' }}
            >
              <Clock size={12} />
              Coming Soon
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
