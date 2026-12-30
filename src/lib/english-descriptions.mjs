// Stable routes for Sergey Shaneri's English type-description editions.
export const englishDescriptions = [
  {
    "code": "ile",
    "name": "Don Quixote",
    "full": "Intuitive Logical Extravert",
    "quadra": "Alpha",
    "edition": "2016",
    "ru": "types/ile",
    "alternate": true,
    "en": "english/descriptions/ile"
  },
  {
    "code": "sei",
    "name": "Dumas",
    "full": "Sensory Ethical Introvert",
    "quadra": "Alpha",
    "edition": "2023",
    "ru": "types/sei",
    "alternate": false,
    "en": "english/sei-semantics-2023"
  },
  {
    "code": "ese",
    "name": "Hugo",
    "full": "Ethical Sensory Extravert",
    "quadra": "Alpha",
    "edition": "2016",
    "ru": "types/ese",
    "alternate": true,
    "en": "english/descriptions/ese"
  },
  {
    "code": "lii",
    "name": "Robespierre",
    "full": "Logical Intuitive Introvert",
    "quadra": "Alpha",
    "edition": "2016",
    "ru": "types/лии-семантика-2016",
    "alternate": true,
    "en": "english/descriptions/lii"
  },
  {
    "code": "eie",
    "name": "Hamlet",
    "full": "Ethical Intuitive Extravert",
    "quadra": "Beta",
    "edition": "2016",
    "ru": "types/эиэ-семантика-2016",
    "alternate": true,
    "en": "english/descriptions/eie"
  },
  {
    "code": "lsi",
    "name": "Maxim Gorky",
    "full": "Logical Sensory Introvert",
    "quadra": "Beta",
    "edition": "2016",
    "ru": "types/lsi",
    "alternate": true,
    "en": "english/descriptions/lsi"
  },
  {
    "code": "sle",
    "name": "Zhukov",
    "full": "Sensory Logical Extravert",
    "quadra": "Beta",
    "edition": "2016",
    "ru": "types/sle",
    "alternate": true,
    "en": "english/descriptions/sle"
  },
  {
    "code": "iei",
    "name": "Yesenin",
    "full": "Intuitive Ethical Introvert",
    "quadra": "Beta",
    "edition": "2016",
    "ru": "types/iei",
    "alternate": true,
    "en": "english/descriptions/iei"
  },
  {
    "code": "lie",
    "name": "Jack London",
    "full": "Logical Intuitive Extravert",
    "quadra": "Gamma",
    "edition": "2016",
    "ru": "types/lie",
    "alternate": true,
    "en": "english/descriptions/lie"
  },
  {
    "code": "esi",
    "name": "Dreiser",
    "full": "Ethical Sensory Introvert",
    "quadra": "Gamma",
    "edition": "2016",
    "ru": "types/esi",
    "alternate": true,
    "en": "english/descriptions/esi"
  },
  {
    "code": "see",
    "name": "Napoleon",
    "full": "Sensory Ethical Extravert",
    "quadra": "Gamma",
    "edition": "2016",
    "ru": "types/see",
    "alternate": true,
    "en": "english/descriptions/see"
  },
  {
    "code": "ili",
    "name": "Balzac",
    "full": "Intuitive Logical Introvert",
    "quadra": "Gamma",
    "edition": "2016",
    "ru": "types/ili",
    "alternate": false,
    "en": "english/descriptions/ili"
  },
  {
    "code": "iee",
    "name": "Huxley",
    "full": "Intuitive Ethical Extravert",
    "quadra": "Delta",
    "edition": "2016",
    "ru": "types/iee",
    "alternate": true,
    "en": "english/descriptions/iee"
  },
  {
    "code": "sli",
    "name": "Gabin",
    "full": "Sensory Logical Introvert",
    "quadra": "Delta",
    "edition": "2016",
    "ru": "types/sli",
    "alternate": true,
    "en": "english/descriptions/sli"
  },
  {
    "code": "lse",
    "name": "Stierlitz",
    "full": "Logical Sensory Extravert",
    "quadra": "Delta",
    "edition": "2016",
    "ru": "types/lse",
    "alternate": true,
    "en": "english/descriptions/lse"
  },
  {
    "code": "eii",
    "name": "Dostoevsky",
    "full": "Ethical Intuitive Introvert",
    "quadra": "Delta",
    "edition": "v1.5 (2026)",
    "ru": "types/eii",
    "alternate": true,
    "en": "english/eii-v15-2026"
  }
];
export const englishIndex = 'english/descriptions';
export const normalizeDescriptionId = (id) => id.replace(/\/$/,'').replace(/\/index$/,'');
export function isEnglishDescription(id) {
 const slug = normalizeDescriptionId(id);
 return slug === 'english' || slug === englishIndex || englishDescriptions.some(x=>x.en===slug);
}
