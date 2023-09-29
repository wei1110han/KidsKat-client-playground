import { Family } from '@/bus/family';
import { useAppDispatch } from '@/store';
import { useState } from 'react';

interface Props {
  family: Family.Item | null;
}

export const useData = ({ family }: Props) => {
  const dispatch = useAppDispatch();

  const [value, setValue] = useState('');

  const onSubmit = () => {};

  return { value, setValue, onSubmit };
};
