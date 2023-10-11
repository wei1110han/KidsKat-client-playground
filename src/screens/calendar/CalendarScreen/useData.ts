import { useState } from 'react';

export const useData = () => {
  const [isOpenedCreatingModal, setIsOpenedCreatingModal] = useState(false);

  return { isOpenedCreatingModal, setIsOpenedCreatingModal };
};
