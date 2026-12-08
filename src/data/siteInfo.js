// src/data/siteInfo.js
// Fixed facts about Munzir and his channels — not language-dependent.
export const SITE_INFO = {
  email: 'munzirmmalik@gmail.com',
  githubUrl: 'https://github.com/Munzir-Malik',
  whatsappPhone: '249121312900',
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappPhone}`;
  },
};

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xwpwrzqk';
