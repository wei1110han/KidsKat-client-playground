import { familySelectors } from '@/bus/family';
import { showToast } from '@/helpers';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import PlusIcon from '@/assets/icons/plus.svg';
import { Routes } from '@/navigation/helpers/Routes';
import { StackNavigationProp } from '@react-navigation/stack';

interface Args {
  onClose: () => void;
  visible: boolean;
}

export const useData = ({ onClose, visible }: Args) => {
  const family = useSelector(familySelectors.getMyDetail);

  const children = useMemo(() => family?.kids || [], [family]);

  const navigation = useNavigation<StackNavigationProp<any>>();

  const [wasShown, setWasShown] = useState(false);

  useEffect(() => {
    if (!visible) {
      setWasShown(false);
    }
  }, [visible]);

  useEffect(() => {
    if (!children.length && visible && !wasShown) {
      showToast({
        title: `Please add at least one kid or pet.\nYou can also add yourself as a kid to plan your own events!`,
        type: 'new_info',
        position: 'bottom',

        props: {
          icon: 'excited_face',
          button: {
            onPress: () => {
              navigation.push(Routes.FAMILY_NAVIGATOR, {
                id: 0,
                isChildFirst: true,
              });

              // navigation.reset(Routes.FAMILY_NAVIGATOR, {
              //   screen: Routes.CHILD_FORM,
              // });
              onClose();
            },
            text: 'Add kid',
            rightIcon: PlusIcon,
          },
        },
        autoHide: false,
      });

      setWasShown(true);
    }
  }, [children, visible, wasShown, onClose]);

  return { children };
};
