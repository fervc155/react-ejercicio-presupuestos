import React  from 'react';

const Error = ({ error }) => {

  if(error)
    return (

      <p className="alert alert-danger error">{error}</p>
        
    );

  return null;
};
 
export default Error;
