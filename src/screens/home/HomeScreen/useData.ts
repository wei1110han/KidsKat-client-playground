import { useState } from 'react';

export const useData = () => {
  const [active, setActive] = useState('');

  return { active, setActive };
};
