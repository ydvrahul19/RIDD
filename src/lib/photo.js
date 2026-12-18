// Free stock photos from Pexels (pexels.com/license — free for commercial use, no credit needed).
// To use your own clinic photos, put them in /public/images and pass '/images/your-photo.jpg' instead.
const px = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export function photo(id, widths = [640, 960, 1440, 1920]) {
  if (typeof id === 'string' && id.startsWith('/')) return { src: id };
  return { src: px(id, widths[widths.length - 2] || widths[0]), srcSet: widths.map(w => `${px(id, w)} ${w}w`).join(', ') };
}

export const PHOTOS = {
  pharmacy: 14797855,      // pharmacist checking medicines at the shelves
  bp: 7659573,             // blood-pressure check (hands only)
  bp2: 7108344,            // blood-pressure check, top view
  ultrasound: 7108414,     // pregnancy ultrasound (hands only)
  pregnancy: 7088480,      // expecting mother, hands on belly
  store: 13119976,         // stocking the medical store
  devices: 31092685,       // BP instrument close-up
  lab: 4047146,            // blood sample tubes
};
