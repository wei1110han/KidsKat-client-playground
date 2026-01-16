import { useModalState } from '@/hooks';

export const useData = () => {
  const [isOpened, setIsOpened] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  return { isOpened, setIsOpened };
};

