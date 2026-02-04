import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: 'container' | 'narrow' | 'text';
}

export default function Container({ 
  children, 
  className = '',
  maxWidth = 'container'
}: ContainerProps) {
  const maxWidthClass = {
    container: 'max-w-container',
    narrow: 'max-w-narrow',
    text: 'max-w-text',
  }[maxWidth];

  return (
    <div className={`${maxWidthClass} mx-auto ${className}`}>
      {children}
    </div>
  );
}
