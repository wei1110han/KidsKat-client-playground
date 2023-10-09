import { useState } from 'react';

export const useData = () => {
  const [active, setActive] = useState('');
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);

  const [childId, setChildId] = useState<number | null>(null);

  return {
    active,
    setActive,
    isOpenedMenu,
    setIsOpenedMenu,
    childId,
    setChildId,
  };
};
