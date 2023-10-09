import { User } from '@/bus/user';
import { useAppDispatch } from '@/store';

export const useCreate = () => {
  const dispatch = useAppDispatch();

  const onCreate = (data: User.Form) => {
    console.log(data);
  };

  return { onCreate };
};
