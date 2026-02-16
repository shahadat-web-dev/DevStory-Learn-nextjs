import React from 'react';

const AuthLayout = ({children}) => {
  return (
    <div className='flex min-h-screen gap-5'>
      <div className='flex-2'>{children}</div>
      <div className='flex-1 flex p-5 justify-center items-center bg-sky-600'>
        <h2 className='text-5xl font-bold'>
          Welcome for Authentication
        </h2>
      </div>
    </div>
  );
};

export default AuthLayout;