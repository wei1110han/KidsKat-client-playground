import { createContext } from 'react';
import { TStatusBarContext } from './types';

export const StatusBarContext = createContext<TStatusBarContext | null>(null);
