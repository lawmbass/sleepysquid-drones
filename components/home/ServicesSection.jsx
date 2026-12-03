import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCamera, FiMap, FiHome, FiActivity, FiSearch } from 'react-icons/fi';
import Image from 'next/image';
import { blurProps } from './marketingImageBlur';
import { SERVICE_NAV } from '@/libs/publicPages.mjs';

const services = [
  {
    id: 1,
    title: 'Aerial Photography & Videography',
    serviceId: 'aerial-media',
    description: 'High-quality photos and videos from unique aerial perspectives for real estate, events, and marketing.',
    icon: <FiCamera className="text-4xl text-blue-500" />,
    image: '/images/service-aerial-photography.jpg'
  },
  {
    id: 2,
    title: 'Mapping & Surveying',
    serviceId: 'mapping-surveying',
    description: 'Precise aerial mapping and 3D modeling for construction, agriculture, and land development.',
    icon: <FiMap className="text-4xl text-blue-500" />,
    image: '/images/service-mapping.jpg'
  },
  {
    id: 3,
    title: 'Real Estate Tours',
    serviceId: 'real-estate',
    description: 'Comprehensive aerial property tours showcasing homes and commercial properties from every angle.',
    icon: <FiHome className="text-4xl text-blue-500" />,
    image: '/images/service-real-estate.jpg'
  },
  {
    id: 4,
    title: 'Inspection Services',
    serviceId: 'inspection',
    description: 'Roof and property condition photos, and construction progress photos. Photos only, not a licensed inspection.',
    icon: <FiSearch className="text-4xl text-blue-500" />,
    image: '/images/service-inspection.jpg'
  },
  {
    id: 5,
    title: 'Event Coverage',
    serviceId: 'event-coverage',
    description: 'Dynamic aerial documentation of weddings, festivals, and special occasions.',
    icon: <FiActivity className="text-4xl text-blue-500" />,
    image: '/images/service-events.jpg'
  }
];

const ServicesSection = ({ onServiceSelect }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Our Drone Services</h2>
          <p className="text-base font-medium text-gray-700 dark:text-gray-300 mb-1">FAA Part 107 Certified &amp; Insured</p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">The business is insured (liability).</p>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover how our professional drone services can transform your projects with stunning aerial perspectives
          </p>
        </div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} variants={itemVariants} onServiceSelect={onServiceSelect} />
          ))}
        </motion.div>

        <nav aria-label="Service pages" className="max-w-3xl mx-auto mt-12 text-center">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {SERVICE_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-medium text-blue-600 hover:underline dark:text-blue-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

const ServiceCard = ({ service, variants, onServiceSelect }) => {
  const handleBookService = (e) => {
    e.preventDefault();
    if (onServiceSelect) {
      onServiceSelect(service.serviceId);
    }
  };

  return (
    <motion.div 
      variants={variants}
      className="bg-white dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300"
    >
      <div className="h-48 overflow-hidden relative">
        <Image 
          src={service.image} 
          alt={service.title} 
          fill
          sizes="(max-width: 768px) calc(100vw - 2rem), (max-width: 1024px) calc(50vw - 2rem), 480px"
          quality={75}
          className="object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
          {...blurProps(service.image)}
        />
      </div>
      <div className="p-6">
        <div className="mb-4">{service.icon}</div>
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{service.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
        <button 
          onClick={handleBookService}
          className="text-blue-500 dark:text-blue-400 font-medium flex items-center hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Book this service
          <svg className="ml-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

export default ServicesSection; 