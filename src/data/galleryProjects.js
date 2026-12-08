// src/data/galleryProjects.js
// Real graphic design work only — six pieces, as provided. Do not add fictional entries.
import tornadoThumbJpg from '../assets/images/gallery/tornado-energy-drink-thumb.jpg';
import tornadoThumbWebp from '../assets/images/gallery/tornado-energy-drink-thumb.webp';
import tornadoFullJpg from '../assets/images/gallery/tornado-energy-drink-full.jpg';
import tornadoFullWebp from '../assets/images/gallery/tornado-energy-drink-full.webp';

import somoThumbJpg from '../assets/images/gallery/somo-game-developer-thumb.jpg';
import somoThumbWebp from '../assets/images/gallery/somo-game-developer-thumb.webp';
import somoFullJpg from '../assets/images/gallery/somo-game-developer-full.jpg';
import somoFullWebp from '../assets/images/gallery/somo-game-developer-full.webp';

import silenceThumbJpg from '../assets/images/gallery/wall-of-silence-thumb.jpg';
import silenceThumbWebp from '../assets/images/gallery/wall-of-silence-thumb.webp';
import silenceFullJpg from '../assets/images/gallery/wall-of-silence-full.jpg';
import silenceFullWebp from '../assets/images/gallery/wall-of-silence-full.webp';

import withYouThumbJpg from '../assets/images/gallery/with-you-little-one-thumb.jpg';
import withYouThumbWebp from '../assets/images/gallery/with-you-little-one-thumb.webp';
import withYouFullJpg from '../assets/images/gallery/with-you-little-one-full.jpg';
import withYouFullWebp from '../assets/images/gallery/with-you-little-one-full.webp';

import nikeThumbJpg from '../assets/images/gallery/nike-free-flyknit-thumb.jpg';
import nikeThumbWebp from '../assets/images/gallery/nike-free-flyknit-thumb.webp';
import nikeFullJpg from '../assets/images/gallery/nike-free-flyknit-full.jpg';
import nikeFullWebp from '../assets/images/gallery/nike-free-flyknit-full.webp';

import poundThumbJpg from '../assets/images/gallery/every-pound-makes-a-difference-thumb.jpg';
import poundThumbWebp from '../assets/images/gallery/every-pound-makes-a-difference-thumb.webp';
import poundFullJpg from '../assets/images/gallery/every-pound-makes-a-difference-full.jpg';
import poundFullWebp from '../assets/images/gallery/every-pound-makes-a-difference-full.webp';

export const GALLERY_PROJECTS = [
  {
    id: 'tornado-energy-drink',
    thumb: { jpg: tornadoThumbJpg, webp: tornadoThumbWebp },
    full: { jpg: tornadoFullJpg, webp: tornadoFullWebp },
    i18n: {
      en: {
        title: 'Tornado Energy Drink',
        description: 'A bold commercial poster for Tornado Energy Drink featuring floating cans and the Arabic slogan "إنت تقدر" (You Can).',
      },
      ar: {
        title: 'مشروب الطاقة Tornado',
        description: 'ملصق تجاري جريء لمشروب الطاقة Tornado، يعرض علبًا طائرة وشعار "إنت تقدر".',
      },
    },
  },
  {
    id: 'somo-game-developer',
    thumb: { jpg: somoThumbJpg, webp: somoThumbWebp },
    full: { jpg: somoFullJpg, webp: somoFullWebp },
    i18n: {
      en: {
        title: 'SOMO Game Developer',
        description: 'A sleek logo design for a game developer, blending a controller icon into modern typography.',
      },
      ar: {
        title: 'شعار SOMO لمطوّر الألعاب',
        description: 'تصميم شعار أنيق لمطوّر ألعاب، يدمج أيقونة يد التحكم مع خط عصري.',
      },
    },
  },
  {
    id: 'wall-of-silence',
    thumb: { jpg: silenceThumbJpg, webp: silenceThumbWebp },
    full: { jpg: silenceFullJpg, webp: silenceFullWebp },
    i18n: {
      en: {
        title: 'Wall of Silence',
        description: 'Created with Photoshop and AI, this piece reflects the war in Sudan and the world’s silence through a desolate, ruined landscape.',
      },
      ar: {
        title: 'جدار الصمت',
        description: 'عمل منفَّذ بالفوتوشوب والذكاء الاصطناعي، يعكس الحرب في السودان وصمت العالم من خلال منظر مقفر ومدمَّر.',
      },
    },
  },
  {
    id: 'with-you-little-one',
    thumb: { jpg: withYouThumbJpg, webp: withYouThumbWebp },
    full: { jpg: withYouFullJpg, webp: withYouFullWebp },
    i18n: {
      en: {
        title: 'With You, Little One',
        description: 'A humanitarian campaign poster for Mubadarat Sara featuring hands forming a heart with the message "معاك يا صغير" (With You, Little One).',
      },
      ar: {
        title: 'معاك يا صغير',
        description: 'ملصق حملة إنسانية لمبادرة سارة، يُظهر يدين تشكّلان قلبًا مع رسالة "معاك يا صغير".',
      },
    },
  },
  {
    id: 'nike-free-flyknit',
    thumb: { jpg: nikeThumbJpg, webp: nikeThumbWebp },
    full: { jpg: nikeFullJpg, webp: nikeFullWebp },
    i18n: {
      en: {
        title: 'Nike Free Flyknit',
        description: 'A high-contrast sneaker ad showcasing a red Nike Free shoe against a bold crimson background.',
      },
      ar: {
        title: 'Nike Free Flyknit',
        description: 'إعلان حذاء رياضي عالي التباين، يعرض حذاء Nike Free أحمر على خلفية قرمزية جريئة.',
      },
    },
  },
  {
    id: 'every-pound-makes-a-difference',
    thumb: { jpg: poundThumbJpg, webp: poundThumbWebp },
    full: { jpg: poundFullJpg, webp: poundFullWebp },
    i18n: {
      en: {
        title: 'Every Pound Makes a Difference',
        description: 'A charity campaign poster for Mubadarat Sara and Street of Accidents Organization urging donations for Sudan under the slogan "جنيهك بيفرق" (Your Pound Makes a Difference).',
      },
      ar: {
        title: 'جنيهك بيفرق',
        description: 'ملصق حملة خيرية لمبادرة سارة ومنظمة شارع الحوادث، يحث على التبرّع لصالح السودان تحت شعار "جنيهك بيفرق".',
      },
    },
  },
];
