import logo from '../assets/logo-redhills.png';
import logoWhite from '../assets/logo-redhills-white.png';
import treeMark from '../assets/tree-mark.png';
import libraryImg from '../assets/library-reading.webp';
import microscopeImg from '../assets/microscope-class.webp';
import scienceLabImg from '../assets/science-lab.webp';

const EXACT_MAPS_URL =
  'https://www.google.com/maps/place/Pudhu+Nagar+3rd+St,+Red+Hills,+Pullilyon,+Dhanduma+Nagar,+Tamil+Nadu+600052/@13.1954138,80.1910245,33a,90y,356.11h,18.56t/data=!3m7!1e1!3m5!1sq0ci3P7m54IEbSURWljolQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D71.44123320657684%26panoid%3Dq0ci3P7m54IEbSURWljolQ%26yaw%3D356.1093243521991!7i16384!8i8192!4m15!1m8!1m7!1s0x3a527b6056220d81:0x193add60507b3826!2sPudhu+Nagar+3rd+St,+Red+Hills,+Pullilyon,+Dhanduma+Nagar,+Tamil+Nadu+600052!3b1!8m2!3d13.1954116!4d80.1910178!16s%2Fg%2F11z1vyvyz3!3m5!1s0x3a527b6056220d81:0x193add60507b3826!8m2!3d13.1954116!4d80.1910178!16s%2Fg%2F11z1vyvyz3?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';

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
  officeHours: '10:00 AM – 4:00 PM',
  workingDays: 'Monday – Saturday',
  schoolHours: '9:00 AM – 4:30 PM',
  address: {
    name: 'MAHARISHI VIDYA MANDIR - RED HILLS',
    street: 'S.NO.136, 148/1B1B, Pudhu Nagar 3rd Street',
    area: 'Puli Lyon Village, Red Hills',
    city: 'Chennai 600 052.',
    full: 'S.NO.136, 148/1B1B, Pudhu Nagar 3rd Street, Puli Lyon Village, Red Hills, Chennai 600 052.',
  },
  phones: [{ display: '+91 91 5027 4747', href: 'tel:+919150274747' }],
  email: 'admin@mvmredhills.com',
  website: {
    display: 'www.mvmredhills.org',
    href: 'https://www.mvmredhills.org',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=13.1954116,80.1910178+(Maharishi%20Vidya%20Mandir,%20Red%20Hills)&t=&z=17&ie=UTF8&iwloc=&output=embed',
  mapLinkUrl: EXACT_MAPS_URL,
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
