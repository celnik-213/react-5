import { useState } from 'react'

function Button({label, variant='primary' || 'secondary'|| 'danger', size = 'sm' || 'md' || 'lg', disabled=false}) {
    const getBackgroundColor = () => {
        if (variant === 'primary') return 'blue';
        if (variant === 'secondary') return 'gray';
        if (variant === 'danger') return 'red';
        return 'blue'; // default to primary color
    }

    const getFontSize = () => {
        if (size === 'sm') return '12px';
        if (size === 'md') return '16px';
        if (size === 'lg') return '20px';
        return '16px'; // default to md size
    }

    return(
         <div> <br/>
  <button className="Button" style={{ backgroundColor: getBackgroundColor(), fontSize: getFontSize() }}
  disabled={disabled}>
    {label}
  </button>
 </div>
    );
}
export default Button;