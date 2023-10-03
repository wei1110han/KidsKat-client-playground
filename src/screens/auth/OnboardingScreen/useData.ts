import { appActions } from '@/bus/app';
import { userSelectors } from '@/bus/user';
import { useAppDispatch } from '@/store';
import { useRef, useState } from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';

const LAST_SLIDE_INDEX = 3;

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);

  const [active, setActive] = useState(0);
  const ref = useRef<ScrollView>(null);

  const { width } = useWindowDimensions();

  const onNext = () => {
    if (!user) return;
    setActive(active => {
      const nextActive = active + 1;

      if (nextActive === LAST_SLIDE_INDEX) {
        dispatch(appActions.updateOnBoarded(user.id));
        return active;
      }

      const offset = width * nextActive;

      ref.current?.scrollTo({ x: offset, animated: true });

      return nextActive;
    });
  };

  return { active, setActive, ref, onNext };
};
