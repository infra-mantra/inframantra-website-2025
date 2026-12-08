import React from "react";

const PropertyWrapper = ({ children, id, className }, ref) => {
  // console.log('Children:', children);
  return (
    <div className={className ? `propertyWrapper ${className}` : "propertyWrapper"} id={id}>
      {children}
    </div>
  );
};

export default PropertyWrapper;
