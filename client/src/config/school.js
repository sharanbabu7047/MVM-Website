import logo from '../assets/logo-redhills.png';
import logoWhite from '../assets/logo-redhills-white.png';
import treeMark from '../assets/tree-mark.png';
import libraryImg from '../assets/library-reading.webp';
import microscopeImg from '../assets/microscope-class.webp';
import scienceLabImg from '../assets/science-lab.webp';

const MAP_QUERY =
  'Maharishi Vidya Mandir, Pudhu Nagar 3rd Street, Puli Lyon Village, Red Hills, Chennai 600052';

export const schoolConfig = {
  name: 'Maharishi Vidya Mandir',
  branch: 'Red Hills',
  fullName: 'Maharishi Vidya Mandir, Red Hills',
  tagline: 'The Knowledge Gurukul in Red Hills',
  motto: 'Knowledge is structured in consciousness',
  managedBy: 'Jai Saraswathi Educational & Charitable Trust',
  board: 'CBSE',
  academicYear: '2027 – 2028',
  classes: 'Pre-KG to Class VII',
  officeHours: '8:00 AM – 5:00 PM',
  workingDays: 'Monday – Saturday',
  schoolHours: '9:00 AM – 4:30 PM',
  address: {
    name: 'MAHARISHI VIDYA MANDIR - RED HILLS',
    street: 'S.No. 136, 148, 1/B, 1B, Pudhu Nagar, 3rd Street',
    area: 'Puli Lyon Village, Red Hills',
    city: 'Chennai – 600052.',
    full: 'S.No. 136, 148, 1/B, 1B, Pudhu Nagar, 3rd Street, Puli Lyon Village, Red Hills, Chennai – 600052.',
  },
  phones: [{ display: '+91 91 5027 4747', href: 'tel:+919150274747' }],
  email: 'admin@mvmredhills.com',
  website: {
    display: 'www.mvmredhills.org',
    href: 'https://www.mvmredhills.org',
  },
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`,
  mapLinkUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`,
};

export const classOptions = [
  'Pre-KG',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
];

export const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Academics', id: 'academics' },
  { label: 'Admissions', id: 'admissions' },
  { label: 'Contact', id: 'contact' },
];

export const enquiryTopics = [
  'Admissions enquiry',
  'Campus visit',
  'Fee structure',
  'School bus facility',
  'General enquiry',
];

export const assets = {
  logo,
  logoWhite,
  treeMark,
  heroSlides: [
    {
      src: libraryImg,
      alt: 'Two smiling students reading in the school library',
      position: '72% center',
    },
    {
      src: scienceLabImg,
      alt: 'A teacher guiding students through a science experiment',
      position: '50% center',
    },
    {
      src: microscopeImg,
      alt: 'Students using microscopes in the school laboratory with their teacher',
      position: '50% 18%',
    },
  ],
  microscope: {
    src: microscopeImg,
    alt: 'Students using microscopes in the school laboratory with their teacher',
  },
  lab: {
    src: scienceLabImg,
    alt: 'A teacher guiding students through a science experiment',
  },
  library: {
    src: libraryImg,
    alt: 'Two students reading in the school library',
  },
};
