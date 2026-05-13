import { Stethoscope, Activity, Pill, Microscope, HeartPulse, Brain, Baby, Bone } from 'lucide-react';
import { Department, Doctor } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Expert care for your heart and circulatory system with advanced diagnostic tools.',
    icon: 'HeartPulse',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Comprehensive treatment for brain, spine, and nervous system disorders.',
    icon: 'Brain',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Specialized healthcare for infants, children, and adolescents.',
    icon: 'Baby',
    imageUrl: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Advanced surgical and non-surgical care for musculoskeletal conditions.',
    icon: 'Bone',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-smith',
    name: 'Dr. Sarah Smith',
    specialization: 'Chief Cardiologist',
    departmentId: 'cardiology',
    bio: 'Dr. Smith has over 15 years of experience in interventional cardiology and structural heart disease.',
    imageUrl: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Mon', 'Wed', 'Fri'],
      hours: '09:00 AM - 05:00 PM'
    },
    rating: 4.9
  },
  {
    id: 'dr-jones',
    name: 'Dr. Michael Jones',
    specialization: 'Senior Neurologist',
    departmentId: 'neurology',
    bio: 'Specializing in neurodegenerative diseases and advanced epilepsy treatments.',
    imageUrl: 'https://images.pexels.com/photos/6129437/pexels-photo-6129437.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Tue', 'Thu', 'Sat'],
      hours: '10:00 AM - 04:00 PM'
    },
    rating: 4.8
  },
  {
    id: 'dr-chen',
    name: 'Dr. Emily Chen',
    specialization: 'Chief Pediatrician',
    departmentId: 'pediatrics',
    bio: 'Dedicated to providing compassionate care for children from infancy through adolescence with 12 years of experience.',
    imageUrl: 'https://images.pexels.com/photos/6129049/pexels-photo-6129049.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Mon', 'Tue', 'Thu'],
      hours: '08:00 AM - 04:00 PM'
    },
    rating: 4.9
  },
  {
    id: 'dr-wilson',
    name: 'Dr. David Wilson',
    specialization: 'Orthopedic Surgeon',
    departmentId: 'orthopedics',
    bio: 'Expert in reconstructive surgery and joint replacements with a focus on minimally invasive techniques.',
    imageUrl: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Wed', 'Fri', 'Sat'],
      hours: '11:00 AM - 07:00 PM'
    },
    rating: 4.7
  },
  {
    id: 'dr-ray',
    name: 'Dr. Lisa Ray',
    specialization: 'Cardiac Surgeon',
    departmentId: 'cardiology',
    bio: 'Specialist in complex cardiothoracic procedures and heart transplant surgery with over 20 years of practice.',
    imageUrl: 'https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Mon', 'Thu'],
      hours: '07:00 AM - 03:00 PM'
    },
    rating: 5.0
  },
  {
    id: 'dr-lee',
    name: 'Dr. James Lee',
    specialization: 'Clinical Neurophysiologist',
    departmentId: 'neurology',
    bio: 'Focused on diagnostic neurophysiology and treatment of complex muscular and nervous system disorders.',
    imageUrl: 'https://images.pexels.com/photos/3902882/pexels-photo-3902882.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Tue', 'Fri'],
      hours: '10:00 AM - 06:00 PM'
    },
    rating: 4.8
  },
  {
    id: 'dr-martinez',
    name: 'Dr. Sophia Martinez',
    specialization: 'Neonatologist',
    departmentId: 'pediatrics',
    bio: 'Expert care for newborns and premature babies, leading our neonatal intensive care unit with precision.',
    imageUrl: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Mon', 'Wed', 'Sat'],
      hours: '09:00 AM - 05:00 PM'
    },
    rating: 4.9
  },
  {
    id: 'dr-brown',
    name: 'Dr. Robert Brown',
    specialization: 'Sports Medicine Specialist',
    departmentId: 'orthopedics',
    bio: 'Specializing in sports-related injuries and rehabilitation for professional athletes and active individuals.',
    imageUrl: 'https://images.pexels.com/photos/3845126/pexels-photo-3845126.jpeg?auto=compress&cs=tinysrgb&w=800',
    availability: {
      days: ['Tue', 'Thu', 'Fri'],
      hours: '08:00 AM - 04:00 PM'
    },
    rating: 4.7
  }
];
