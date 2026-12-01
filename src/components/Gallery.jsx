import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryStyles, getImagesForStyle } from '../data/gallery'

export default function Gallery() {
  const [activeStyle, setActiveStyle] = useState(galleryStyles[0].id)
  const [selectedImage, setSelectedImage] = useState(null)

  const currentStyle = galleryStyles.find((s) => s.id === activeStyle)
  const currentImages = getImagesForStyle(activeStyle)

  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-6xl overflow-hidden border-t border-border px-6 py-24"
    >
      {/* Заголовок секции */}
      <motion.div
        className="mx-auto mb-14 max-w-3xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="mb-3 text-sm uppercase tracking-widest text-accent-2">
          Сгенерировано AI
        </p>
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          ИИ{' '}
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            Галерея
          </span>
        </h2>
        <p className="text-lg text-muted">
          Выбери стиль и посмотри, как он раскрывается в разных объектах.
        </p>
      </motion.div>

      {/* Табы стилей (адаптивные, с переносом) */}
      <div className="mb-10 flex flex-wrap justify-center gap-2 md:gap-3">
        {galleryStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => setActiveStyle(style.id)}
            className={`rounded-full px-4 py-2 text-xs md:text-sm font-medium transition-all duration-300 ${
              activeStyle === style.id
                ? 'bg-accent text-text shadow-[0_0_20px_-5px_rgba(139,92,246,0.8)]'
                : 'bg-card border border-border text-muted hover:border-accent-2 hover:text-text'
            }`}
          >
            {style.label}
          </button>
        ))}
      </div>

      {/* Блок с контентом (Градиентный фон) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStyle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-card p-6 md:p-8 shadow-2xl border border-accent/30 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95]"
        >
          {/* Декоративное свечение (розовое и голубое) */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-pink-500/20 blur-[80px]" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-accent-2/20 blur-[80px]" />

          {/* Контент поверх свечения */}
          <div className="relative z-10">
            {/* Описание стиля */}
            <div className="mb-8 max-w-4xl">
              <h3 className="mb-3 text-2xl font-bold text-white">
                {currentStyle.label}
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-indigo-100">
                {currentStyle.description}
              </p>
            </div>

            {/* Сетка картинок */}
            {currentImages.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
                {currentImages.map((item, i) => (
                  <motion.div
                    key={item.id}
                    className="group relative aspect-square overflow-hidden rounded-xl bg-indigo-900/50 cursor-pointer shadow-md hover:shadow-lg transition-all border border-indigo-400/20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelectedImage(item)}
                  >
                    <img
                      src={item.image}
                      alt={item.themeLabel}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Бейдж с темой */}
                    <div className="absolute bottom-2 left-2 rounded-full bg-accent/80 px-2.5 py-1 text-[10px] md:text-xs font-medium text-white backdrop-blur-sm shadow-sm">
                      {item.themeLabel}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-center text-indigo-200 py-10">
                Картинки для этого стиля еще генерируются...
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Лайтбокс (увеличение картинки на весь экран) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.themeLabel}
                className="w-full h-full object-contain rounded-card shadow-2xl"
              />
              <div className="mt-4 text-center">
                <h3 className="text-2xl font-bold text-text">{selectedImage.themeLabel}</h3>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 md:-right-10 text-text hover:text-accent transition-colors text-2xl"
                aria-label="Закрыть"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}