import React from 'react';
import Image from 'next/image';

interface CardProps {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  className?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  imageAlt = '',
  className = '',
  children,
}) => {
  return (
    <div className={`bg-white rounded-soft shadow-soft overflow-hidden transition-all duration-300 hover:shadow-gentle hover:-translate-y-1 ${className}`}>
      {image && (
        <div className="relative w-full h-48 sm:h-56 md:h-64">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="p-6 sm:p-8">
        {title && (
          <h3 className="text-lg sm:text-xl font-serif font-semibold mb-3 text-neutral-800">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            {description}
          </p>
        )}
        {children}
      </div>
    </div>
  );
};

export default Card;
