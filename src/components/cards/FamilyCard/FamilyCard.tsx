import { Family } from '@/bus/family';
import { View } from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components/base';
import { ReactNode, useMemo } from 'react';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import TimerIcon from '@/assets/icons/timer.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';

interface Props {
  family: Family.Item;
  onAdd: () => void;
}
type Icon = {
  [key in Family.Statuses]: ReactNode;
};

const getCount = (count: number, word: string) =>
  count ? `${count} ${word}` : '';

export const FamilyCard = ({ family, onAdd }: Props) => {
  const Icons: Icon = {
    new: (
      <IconButton size={24} onPress={onAdd}>
        <PlusIcon color={palette.text.default} />
      </IconButton>
    ),
    added: (
      <View style={styles.circle}>
        <CheckMarkIcon width={20} height={20} color={palette.text.white} />
      </View>
    ),
    pending: <TimerIcon color={palette.text.default} />,
  };

  const children = useMemo(() => {
    if (!family.childrenCount && !family.petsCount) return;

    const children = getCount(family.childrenCount, 'kids');
    const pets = getCount(family.petsCount, 'adults');

    return (
      <Typography type="footnote" color="tertiary">
        {children}
        {pets && ', '}
        {pets}
      </Typography>
    );
  }, [family]);

  const icon = Icons[family.status];

  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        <Typography numberOfLines={1} type="subHeadlineSemiBold">
          {family.nickname}
        </Typography>
        {children}
      </View>

      {icon}
    </View>
  );
};
