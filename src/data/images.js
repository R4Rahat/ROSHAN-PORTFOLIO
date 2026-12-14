/**
 * ─────────────────────────────────────────────────────────────
 *  IMAGES — change every photo on the site from THIS one file.
 * ─────────────────────────────────────────────────────────────
 *  • Your own photos live in  public/images/  (photo-1.jpg …)
 *    Drop a new file in there and point an entry at it, e.g.
 *        heroPortrait: '/images/my-new-photo.jpg'
 *  • Or paste any image URL (Unsplash, Google Drive direct, …):
 *        heroPortrait: 'https://…'
 *  • `objectPosition` shifts the crop (e.g. '50% 20%' = face up top).
 * ─────────────────────────────────────────────────────────────
 */

export const images = {
  // Hero portrait (pink shirt, from portfolio.html)
  heroPortrait: '/images/photo-1.jpg',

  // About / “Hello I’m Roshan” portrait (blue patterned shirt)
  aboutPortrait: '/images/photo-2.jpg',

  // “Beyond the brief” gallery
  gallery: [
    { src: '/images/photo-1.jpg', alt: 'Roshan Khan portrait', objectPosition: '50% 20%' },
    { src: '/images/photo-2.jpg', alt: 'Roshan Khan in a blue patterned shirt', objectPosition: '50% 25%' },
  ],

  // Creator-niche tiles in the Network / collage section.
  // Replace any src with your own campaign / creator photos.
  niches: [
    {
      label: 'Gaming',
      src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=900&auto=format&fit=crop',
      alt: 'Gaming creator campaign',
    },
    {
      label: 'Sports',
      src: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=900&auto=format&fit=crop',
      alt: 'Sports creator campaign',
    },
    {
      label: 'Fitness',
      src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=900&auto=format&fit=crop',
      alt: 'Fitness creator campaign',
    },
    {
      label: 'Skincare & Beauty',
      src: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop',
      alt: 'Skincare and beauty creator campaign',
    },
    {
      label: 'Lifestyle',
      src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=900&auto=format&fit=crop',
      alt: 'Lifestyle creator campaign',
    },
    {
      label: 'Technology',
      src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=900&auto=format&fit=crop',
      alt: 'Technology creator campaign',
    },
  ],
}

export default images
