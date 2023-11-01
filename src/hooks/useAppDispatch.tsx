import { store } from '@/store';
import { useDispatch } from 'react-redux';

export const useAppDispatch = useDispatch<typeof store.dispatch>;
