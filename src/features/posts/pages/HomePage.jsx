import React from 'react';
import Feed from '../components/Feed';
import Sidebar from '../components/Sidebar';

const HomePage = () => {
  return (
    <div className="flex justify-center">
      <Feed />
      <Sidebar />
    </div>
  );
};

export default HomePage;


