import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, ExternalLink, Layers, Tag, Monitor, Tablet, Smartphone, FileText } from 'lucide-react'
import { templates, tierInfo } from '../data/templates'
import { useState } from 'react'

type Viewport = 'desktop' | 'tablet' | 'mobile'

const viewportWidths: Record<Viewport, string> = {
  desktop: '100%',
  tablet:  '768px',
  mobile:  '375px',
}

export default function Preview() {
  const { slug } = useParams<{ slug: string }>()
  const [viewport, setViewport] = useState<Viewport>('desktop')
  const template = templates.find(t => t.slug === slug)

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Template Not Found</h1>
          <Link to="/templates" className="btn-primary">Back to Templates</Link>
        </div>
      </div>
    )
  }

  const tier = tierInfo[template.tier]

  return (
    <div className="min-h-screen pt-16 flex flex-col">
      {/* Top bar */}
      <div
        className="sticky top-16 z-30 border-b border-vault-border px-4 sm:px-6 py-3 flex items-center gap-4"
        style={{ background: 'rgba(8,8,10,0.95)', backdropFilter: 'blur(20px)' }}
      >
        <Link
          to="/templates"
          className="btn-ghost text-sm flex items-center gap-1.5"
        >
          <ArrowLeft size={15} />
          Back
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-bold text-vault-white truncate">{template.name}</h1>
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase"
              style={{ background: `${tier.color}20`, color: tier.color, border: `1px solid ${tier.color}30` }}
            >
              {tier.label}
            </span>
            <span className="text-vault-muted text-xs">{template.industry}</span>
          </div>
        </div>

        {/* Viewport switcher */}
        <div className="hidden sm:flex items-center gap-1 border border-vault-border rounded-lg p-1">
          {([
            { key: 'desktop' as const, Icon: Monitor },
            { key: 'tablet' as const,  Icon: Tablet },
            { key: 'mobile' as const,  Icon: Smartphone },
          ]).map(({ key, Icon }) => (
            <button
              key={key}
              onClick={() => setViewport(key)}
              className={`p-1.5 rounded-md transition-all ${
                viewport === key
                  ? 'bg-vault-gold/20 text-vault-gold'
                  : 'text-vault-muted hover:text-vault-white'
              }`}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>

        {template.downloadUrl ? (
          <a
            href={template.downloadUrl}
            download
            className="btn-primary text-sm px-4 py-2 flex items-center gap-2"
          >
            <Download size={15} />
            Download
          </a>
        ) : (
          <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2 opacity-50 cursor-not-allowed" disabled>
            <Download size={15} />
            Coming Soon
          </button>
        )}
      </div>

      {/* Preview area */}
      <div className="flex-1 flex">
        {/* Canvas */}
        <div className="flex-1 flex items-center justify-center bg-vault-black/50 p-6 overflow-auto">
          <motion.div
            key={viewport}
            className="relative rounded-xl overflow-hidden shadow-card transition-all duration-300"
            style={{
              width: viewportWidths[viewport],
              maxWidth: '100%',
              minHeight: 500,
            }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {template.livePreviewUrl ? (
              /* Live iframe preview */
              <iframe
                key={template.livePreviewUrl}
                src={template.livePreviewUrl}
                title={`${template.name} preview`}
                className="w-full border-0"
                style={{ height: '80vh', minHeight: 600, background: template.previewColor }}
              />
            ) : (
              /* Simulated wireframe fallback */
              <div
                className="flex flex-col"
                style={{ background: template.previewColor, minHeight: 600 }}
              >
                {/* Fake nav */}
                <div
                  className="flex items-center justify-between px-8 py-5 border-b"
                  style={{ borderColor: `${template.accentColor}20` }}
                >
                  <div className="w-24 h-3 rounded-full" style={{ background: template.accentColor, opacity: 0.9 }} />
                  <div className="flex gap-6">
                    {[0,1,2,3].map(i => <div key={i} className="w-12 h-2 rounded-full bg-white/20" />)}
                  </div>
                  <div
                    className="w-28 h-8 rounded-lg"
                    style={{ background: template.accentColor, opacity: 0.85 }}
                  />
                </div>

                {/* Hero */}
                <div className="flex flex-col items-center justify-center py-24 px-8 gap-5"
                  style={{
                    background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${template.accentColor}15 0%, transparent 70%)`,
                  }}
                >
                  <div className="w-3/4 h-6 rounded-full bg-white/80" />
                  <div className="w-1/2 h-4 rounded-full bg-white/40" />
                  <div className="w-2/5 h-3 rounded-full bg-white/25 mt-2" />
                  <div className="flex gap-3 mt-4">
                    <div className="w-32 h-12 rounded-xl" style={{ background: template.accentColor, opacity: 0.9 }} />
                    <div className="w-32 h-12 rounded-xl border" style={{ borderColor: `${template.accentColor}50` }} />
                  </div>
                </div>

                {/* Features grid */}
                <div className="grid grid-cols-3 gap-4 px-8 pb-12">
                  {[0,1,2].map(i => (
                    <div
                      key={i}
                      className="rounded-xl p-5 flex flex-col gap-3"
                      style={{
                        background: `${template.accentColor}10`,
                        border: `1px solid ${template.accentColor}20`,
                      }}
                    >
                      <div className="w-8 h-8 rounded-lg" style={{ background: template.accentColor, opacity: 0.7 }} />
                      <div className="w-3/4 h-2.5 rounded-full bg-white/60" />
                      <div className="w-full h-2 rounded-full bg-white/25" />
                      <div className="w-5/6 h-2 rounded-full bg-white/25" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block w-80 border-l border-vault-border p-6 overflow-y-auto"
          style={{ background: '#0f0f12' }}
        >
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black mb-1">{template.name}</h2>
              <p className="text-vault-muted text-sm leading-relaxed">{template.description}</p>
            </div>

            <div>
              <p className="section-label mb-3">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {template.stack.map(tech => (
                  <span key={tech} className="badge-vault flex items-center gap-1">
                    <Layers size={10} />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="section-label mb-3">Tags</p>
              <div className="flex flex-wrap gap-2">
                {template.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs border border-vault-border text-vault-muted capitalize"
                  >
                    <Tag size={9} className="inline mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-vault-border space-y-3">
              {template.downloadUrl ? (
                <a
                  href={template.downloadUrl}
                  download
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <Download size={16} />
                  Download Template
                </a>
              ) : (
                <button className="btn-primary w-full flex items-center justify-center gap-2 opacity-50 cursor-not-allowed" disabled>
                  <Download size={16} />
                  Coming Soon
                </button>
              )}
              {template.promptUrl ? (
                <Link
                  to={`/prompt/${template.slug}`}
                  className="btn-ghost w-full flex items-center justify-center gap-2 border border-vault-border hover:border-vault-gold/40 transition-colors"
                >
                  <FileText size={16} />
                  Download Prompt
                </Link>
              ) : (
                <button
                  className="btn-ghost w-full flex items-center justify-center gap-2 border border-vault-border opacity-40 cursor-not-allowed"
                  disabled
                >
                  <FileText size={16} />
                  Download Prompt
                </button>
              )}
              {template.livePreviewUrl ? (
                <a
                  href={template.livePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full flex items-center justify-center gap-2"
                >
                  <ExternalLink size={16} />
                  Live Preview
                </a>
              ) : (
                <button className="btn-secondary w-full flex items-center justify-center gap-2 opacity-40 cursor-not-allowed" disabled>
                  <ExternalLink size={16} />
                  Live Preview
                </button>
              )}
            </div>

            <div className="card-vault p-4 text-center">
              <p className="text-xs text-vault-muted mb-2">Need all templates?</p>
              <Link to="/pricing" className="text-sm font-semibold" style={{ color: '#c9a84c' }}>
                View Pro Plan →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
