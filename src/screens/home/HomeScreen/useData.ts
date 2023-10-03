import { useState } from 'react';

export const useData = () => {
  const [active, setActive] = useState('');
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);

  return { active, setActive, isOpenedMenu, setIsOpenedMenu };
};
