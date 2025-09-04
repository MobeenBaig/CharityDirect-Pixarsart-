import React from 'react';
import Button from 'react-bootstrap/Button';

const NewFinancialAdvisorButton = ({ onClick, size = 'md', variant = 'primary', className = '' }) => {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={`ado-new-financial-advisor-btn ${className}`}
      style={{width:'clamp(6.25rem, 4.4125rem + 9.1875vw, 15.4375rem)', height:'48px' , textWrap:'nowrap' }}
    >
      New Financial Advisor
    </Button>
  );
};

export default NewFinancialAdvisorButton;