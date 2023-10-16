import { familySelectors } from '@/bus/family';
import { useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const [isOpenedCreatingModal, setIsOpenedCreatingModal] = useState(false);

  return { isOpenedCreatingModal, setIsOpenedCreatingModal };
};
