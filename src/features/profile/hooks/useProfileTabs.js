import { useState } from 'react';

export const useProfileTabs = (initialTab = 'posts') => {
  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return {
    activeTab,
    setActiveTab: handleTabChange,
  };
};

