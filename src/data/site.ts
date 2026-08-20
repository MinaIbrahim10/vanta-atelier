import { Gauge, Paintbrush, RotateCcw, Ruler } from 'lucide-react';

export const features = [
  {
    icon: Ruler,
    number: '01',
    title: 'Precision fit',
    description: 'Rider measurements, posture and daily use shape every cockpit, saddle and frame decision.'
  },
  {
    icon: Paintbrush,
    number: '02',
    title: 'Made personal',
    description: 'Finishes, contact points and component language are selected as one coherent object—not a parts list.'
  },
  {
    icon: Gauge,
    number: '03',
    title: 'Built to move',
    description: 'Every build is tuned for Berlin streets, long rides and the exact way its rider moves through the city.'
  },
  {
    icon: RotateCcw,
    number: '04',
    title: 'Restore, not replace',
    description: 'We revive meaningful frames with modern reliability while preserving the character worth keeping.'
  }
];

export const contactCards = [
  { label: 'WhatsApp', value: '+49 30 555 0148', href: 'https://wa.me/49305550148', type: 'whatsapp' },
  { label: 'Instagram', value: '@vanta.atelier', href: 'https://instagram.com/', type: 'instagram' },
  { label: 'Call the atelier', value: '+49 30 555 0148', href: 'tel:+49305550148', type: 'phone' }
];


export const products = [
  {
    name: 'VANTA / Stadt 01',
    price: '€2,890',
    description: 'A clean urban build with steel confidence, agile geometry and understated finishing for daily Berlin miles.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=84'
  },
  {
    name: 'VANTA / Strecke 02',
    price: '€3,640',
    description: 'A faster all-road machine tuned for long weekends, mixed surfaces and precise, composed handling at speed.',
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1200&q=84'
  },
  {
    name: 'VANTA / Nacht 03',
    price: '€4,280',
    description: 'A monochrome performance build with restrained detailing, integrated lighting and a deliberately quiet visual language.',
    image: 'https://images.unsplash.com/photo-1664979940965-3707e913bf06?auto=format&fit=crop&w=1200&q=84'
  }
];
