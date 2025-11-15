
import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '', type = 'button' }) => {
  const baseClasses = 'px-m py-s font-display font-semibold rounded-lg transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-accent';

  const variantClasses = {
    primary: 'bg-primary-accent text-white hover:bg-opacity-90 hover:shadow-hover hover:scale-[1.02]',
    secondary: 'bg-divider text-text-primary hover:bg-opacity-80 hover:shadow-hover hover:scale-[1.02]',
    ghost: 'bg-transparent text-primary-accent border border-primary-accent hover:bg-primary-accent hover:text-white',
    danger: 'bg-danger text-white hover:bg-opacity-90',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
