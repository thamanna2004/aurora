import React, { useState, useEffect } from 'react';
import SectionHeader from '../ui/SectionHeader';

const GALLERY_ITEMS = [
  {
    id: 'g1',
    caption: 'Lobby light, golden hour',
    location: 'Stockholm',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85',
    size: 'tall',
  },
  {
    id: 'g2',
    caption: 'Suite detail, organic linen',
    location: 'Lofoten',
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85',
    size: 'wide',
  },
  {
    id: 'g3',
    caption: 'Communal table, evening service',
    location: 'Lisbon',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85',
    size: 'square',
  },
  {
    id: 'g4',
    caption: 'Thermal pool under open sky',
    location: 'Reykjavík',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85',
    size: 'square',
  },
  {
    id: 'g5',
    caption: 'Architectural heritage facade',
    location: 'Brooklyn',
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=85',
    size: 'tall',
  },
  {
    id: 'g6',
    caption: 'Local artisan workshop',
    location: 'Kyoto',
    image:
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85',
    size: 'wide',
  },
  {
    id: 'g7',
    caption: 'Rooftop terrace at dusk',
    location: 'Lisbon',
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3b4?auto=format&fit=crop&w=900&q=85',
    size: 'square',
  },
  {
    id: 'g8',
    caption: 'Northern light, glass dome',
    location: 'Norway',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85',
    size: 'square',
  },
  {
    id: 'g9',
    caption: 'Departure, city silhouette',
    location: 'Global',
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85',
    size: 'hero',
  },
  {
    id: 'g10',
    caption: 'Spa sanctuary, stone & steam',
    location: 'Abisko',
    image:
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=85',
    size: 'square',
  },
  {
    id: 'g11',
    caption: 'Bar mixology, amber glass',
    location: 'Stockholm',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85',
    size: 'tall',
  },
  {
    id: 'g12',
    caption: 'Morning coffee ritual',
    location: 'Williamsburg',
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=85',
    size: 'wide',
  },
];

const SIZE_CLASS = {
  tall: 'gallery-item--tall',
  wide: 'gallery-item--wide',
  square: 'gallery-item--square',
  hero: 'gallery-item--hero',
};

export default function EditorialGallery() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => e.key === 'Escape' && setLightbox(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  return (
    <section id="gallery" className="section-enter gallery-section section-pad bg-luxury-cream">
      <div className="container-editorial mb-10 md:mb-14">
        <SectionHeader
          index="06"
          eyebrow="Gallery"
          title="Moments in"
          titleAccent="motion"
          description="An editorial archive of light, texture, and belonging—minimal framing, maximum feeling."
          align="left"
          className="!items-start !text-left"
        />
      </div>

      <div className="container-editorial">
        <div className="editorial-gallery reveal-scale" role="list">
          {GALLERY_ITEMS.map((item, i) => (
            <figure
              key={item.id}
              role="listitem"
              className={`gallery-item reveal ${SIZE_CLASS[item.size] || 'gallery-item--square'} ${
                i % 3 === 1 ? 'reveal-delay-1' : i % 3 === 2 ? 'reveal-delay-2' : ''
              }`}
              onClick={() => setLightbox(item)}
              onKeyDown={(e) => e.key === 'Enter' && setLightbox(item)}
              tabIndex={0}
            >
              <img src={item.image} alt={item.caption} className="gallery-item__img" loading="lazy" />
              <div className="gallery-item__veil" aria-hidden />
              <figcaption className="gallery-item__caption">
                <span className="type-display-sm text-luxury-gold">{item.location}</span>
                <span className="gallery-item__title">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
          onKeyDown={(e) => e.key === 'Escape' && setLightbox(null)}
        >
          <button
            type="button"
            className="gallery-lightbox__close type-display-sm"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            Close
          </button>
          <img
            src={lightbox.image.replace('w=900', 'w=1400')}
            alt={lightbox.caption}
            className="gallery-lightbox__img"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="gallery-lightbox__meta type-quote text-white/90 mt-4 text-center">
            {lightbox.caption}
            <span className="block type-display-sm text-luxury-gold mt-1">{lightbox.location}</span>
          </p>
        </div>
      )}
    </section>
  );
}
