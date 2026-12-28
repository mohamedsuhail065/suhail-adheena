import heroImg from '../assets/images/couple-2.jpg'
import gallery1 from '../assets/images/couple-2.jpg'
import gallery2 from '../assets/images/couple-1.jpg'
import gallery3 from '../assets/images/couple-3.jpg'

/**
 * Single source of truth — edit names, dates, venues, phones, maps, and photos here.
 */
const wedding = {
  groom: {
    firstName: 'Mohamed Suhail',
    shortName: 'Suhail',
    lastName: '',
    fullName: 'Mohamed Suhail',
    parents: 'Mr. Easa M & Mrs. Sameera Easa',
    addressLines: ['Mundrotte House, Kodikkamkunnu', 'P.O. Kumaranellur, Palakkad'],
    family: 'Mundrotte House',
    initial: 'S',
  },
  bride: {
    firstName: 'Adheena Sageer',
    shortName: 'Adheena',
    nickname: 'Kukku',
    lastName: 'Sageer',
    fullName: 'Adheena Sageer',
    parents: 'Mr. Sageer E.M. & Mrs. Reeja Sageer',
    addressLines: ['Erattuparambil House', 'P.O. Mathilakam, Thrissur'],
    family: 'Erattuparambil House',
    initial: 'A',
  },

  /**
   * Primary dates (Asia/Kolkata +05:30).
   */
  nikahDateISO: '2027-01-02T12:00:00+05:30',
  nikahDate: new Date('2027-01-02T12:00:00+05:30'),
  weddingDateISO: '2027-01-03T12:00:00+05:30',
  weddingDate: new Date('2027-01-03T12:00:00+05:30'),

  date: {
    weekday: 'Sunday',
    weekdayUpper: 'SUNDAY',
    month: 'January',
    monthUpper: 'JANUARY',
    day: 3,
    dayOrdinal: '3RD',
    year: 2027,
    hijri: '14 Rajab 1447 AH',
    displayLong: '3 January 2027',
    displayFull: 'Sunday, 3 January 2027',
    displayUpper: '3RD JANUARY 2027',
    time: '12:00 Noon',
    nikahWeekday: 'Saturday',
    nikahWeekdayUpper: 'SATURDAY',
    nikahDay: 2,
    nikahDisplayLong: '2 January 2027',
    nikahDisplayFull: 'Saturday, 2 January 2027',
    nikahHijri: '13 Rajab 1447 AH',
    nikahTime: '12:00 Noon',
  },

  venue: {
    name: 'Zain Regency, Kanjirathani',
    city: 'Kanjirathani, Palakkad, Kerala',
    full: 'Zain Regency, Kanjirathani, Palakkad, Kerala',
  },

  locations: {
    wedding: {
      id: 'wedding',
      eyebrow: 'Wedding Celebration',
      sideLabel: "Groom's Side",
      dateLabel: 'Sunday, 3 January 2027',
      hijri: '14 Rajab 1447 AH',
      time: '12:00 Noon',
      name: 'Zain Regency',
      lines: ['Kanjirathani, Kappur', 'Palakkad, Kerala 679552'],
      url: 'https://www.google.com/maps/search/?api=1&query=Zain+Regency+Auditorium+Kanjirathani+Palakkad+Kerala',
      qrUrl: 'https://qrto.org/sZqu5i',
      qrImage: '/card/groom-location-qr.png',
      embedUrl:
        'https://maps.google.com/maps?q=Zain+Regency+Kanjirathani+Palakkad+Kerala&z=15&output=embed',
    },
    nikah: {
      id: 'nikah',
      eyebrow: 'Nikah Ceremony',
      sideLabel: "Bride's Side",
      dateLabel: 'Saturday, 2 January 2027',
      hijri: '13 Rajab 1447 AH',
      time: '12:00 Noon',
      name: 'RAK Plaza',
      lines: ['Punnakkabazar, Mathilakam', 'Thrissur, Kerala 680685'],
      url: 'https://maps.app.goo.gl/tFyVfh5GkftfsWJf8',
      qrUrl: 'https://maps.app.goo.gl/tFyVfh5GkftfsWJf8',
      qrImage: '/card/bride-location-qr.jpg',
      embedUrl:
        'https://maps.google.com/maps?q=RAK+Plaza+Punnakkabazar+Mathilakam+Thrissur+Kerala&z=15&output=embed',
    },
  },

  map: {
    label: 'Zain Regency, Kanjirathani',
    url: 'https://www.google.com/maps/search/?api=1&query=Zain+Regency+Auditorium+Kanjirathani+Palakkad+Kerala',
    embedUrl:
      'https://maps.google.com/maps?q=Zain+Regency+Kanjirathani+Palakkad+Kerala&z=15&output=embed',
  },

  contact: {
    /** Primary contact (Groom's family) */
    phone: '+91 99951 40254',
    phoneHref: 'tel:+919995140254',
    whatsappHref: 'https://wa.me/919995140254',
    groomFamily: {
      heading: "Groom's Family",
      parents: 'Mr. Easa M & Mrs. Sameera Easa',
      address: 'Mundrotte House, Kodikkamkunnu, P.O. Kumaranellur',
      phones: [
        {
          display: '+91 99951 40254',
          href: 'tel:+919995140254',
          whatsappHref: 'https://wa.me/919995140254',
        },
      ],
    },
    brideFamily: {
      heading: "Bride's Family",
      parents: 'Mr. Sageer E.M. & Mrs. Reeja Sageer',
      address: 'Erattuparambil House, P.O. Mathilakam',
      phones: [
        {
          display: '+91 70126 16945',
          href: 'tel:+917012616945',
          whatsappHref: 'https://wa.me/917012616945',
        },
        {
          display: '+91 97458 78543',
          href: 'tel:+919745878543',
          whatsappHref: 'https://wa.me/919745878543',
        },
      ],
    },
  },

  invitations: [
    {
      id: 'bride-invite',
      label: '2 Jan · Nikah',
      src: '/card/bride-invitation.jpg',
      alt: "Bride's Nikah invitation — Adheena Sageer with Mohamed Suhail, 2 January 2027 at RAK Plaza, Punnakkabazar",
      caption: 'Saturday, 2 January 2027 · 12:00 Noon · RAK Plaza, Punnakkabazar',
    },
    {
      id: 'groom-invite',
      label: '3 Jan · Wedding',
      src: '/card/groom-invitation.jpg',
      alt: "Groom's wedding invitation — Mohamed Suhail & Adheena Sageer, 3 January 2027 at Zain Regency, Kanjirathani",
      caption: 'Sunday, 3 January 2027 · 12:00 Noon · Zain Regency, Kanjirathani',
    },
  ],

  images: {
    invitation: '/card/groom-invitation.jpg',
    cover: '/card/groom-save-the-date.jpg',
    hero: heroImg,
    gallery: [
      {
        id: 1,
        src: gallery1,
        alt: 'Mohamed Suhail and Adheena Sageer smiling together with The Forty Rules of Love',
        featured: true,
      },
      {
        id: 2,
        src: gallery2,
        alt: 'Mohamed Suhail and Adheena Sageer holding hands beside The Forty Rules of Love',
      },
      {
        id: 3,
        src: gallery3,
        alt: 'Mohamed Suhail and Adheena Sageer reading together',
      },
    ],
  },

  /** Place a file at public/music/wedding.mp3 to enable audio */
  music: {
    src: '/music/wedding.mp3',
    title: 'Wedding Nasheed — Muhammad Al Muqit',
  },

  copy: {
    bismillahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    bismillahEnglish: 'In the Name of Allah, Most Gracious, Most Merciful',
    salaamArabic: 'السَّلَامُ عَلَيْكُمْ',
    inshaAllah: "In Sha' Allah",
    loadingSubtitle: 'In the name of Allah, Most Gracious, Most Merciful',
    openInvitation: 'Open Invitation',
    heroEyebrow: 'With the blessings of Almighty Allah',
    heroInvite: 'We cordially invite you to celebrate our wedding',
    joinCelebration: 'View Invitation',
    blessingHeading: 'Your Esteemed Presence & Prayers',
    blessingText:
      'Your esteemed presence and heartfelt prayers with family on this auspicious occasion will make our celebration truly blessed and memorable.',
    compliments: 'Best Compliments From: Family & Friends',
    quoteArabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا',
    quote: 'And of His signs is that He created\nfor you mates from among yourselves,\nthat you may find tranquility in them.',
    quoteSource: 'Surah Ar-Rum · 30:21',
    receptionNote: 'Nikah on 2 Jan at 12:00 Noon (RAK Plaza, Punnakkabazar) · Wedding on 3 Jan at 12:00 Noon (Zain Regency, Kanjirathani)',
    ceremonyHeading: 'Save the Dates',
    todayIsWedding: 'Today is our Wedding · BarakAllahu Lakuma',
    footerLove: 'Best Compliments From: Family & Friends',
    locationEyebrow: 'Locations',
    locationHeading: 'Find Us',
    locationIntro:
      'Join us for the Nikah on Saturday, 2 January 2027 at RAK Plaza, Punnakkabazar, and the wedding celebration on Sunday, 3 January 2027 at Zain Regency, Kanjirathani.',
  },

  seo: {
    title: 'Mohamed Suhail & Adheena Sageer — Wedding Invitation',
    description:
      'In the name of Allah, Most Gracious, Most Merciful. You are cordially invited to celebrate the wedding of Mohamed Suhail & Adheena Sageer — Nikah on Saturday, 2 January 2027 at 12:00 Noon (RAK Plaza, Punnakkabazar) and Wedding on Sunday, 3 January 2027 at 12:00 Noon (Zain Regency, Kanjirathani).',
  },
}

export default wedding
