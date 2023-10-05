import { Family } from '@/bus/family';
import { View } from 'react-native';
import { styles } from './styles';
import { Container, Typography } from '@/components/base';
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
  [key in Family.Statuses | 'NEW']: ReactNode;
};

const getCount = (count: number, word: string) =>
  count ? `${count} ${word}` : '';

export const FamilyCard = ({ family, onAdd }: Props) => {
  const Icons: Icon = {
    NEW: (
      <IconButton onPress={onAdd} padding={1}>
        <PlusIcon color={palette.text.default} />
      </IconButton>
    ),
    ACCEPTED: (
      <View style={styles.circle}>
        <CheckMarkIcon width={20} height={20} color={palette.text.white} />
      </View>
    ),
    PENDING: <TimerIcon color={palette.text.default} />,
  };

  const children = useMemo(() => {
    if (!family.kidsCount && !family.parentsCount) return;

    console.log(!family.kidsCount && !family.parentsCount);

    const children = getCount(family.kidsCount, 'kids');
    const parents = getCount(family.parentsCount, 'adults');

    return (
      <Typography type="footnote" color="tertiary">
        {children}
        {parents && ', '}
        {parents}
      </Typography>
    );
  }, [family]);

  const icon = Icons[family.friendshipStatus || 'NEW'];

  return (
    <Container gap="small" isMargin style={styles.wrapper}>
      <View style={styles.content}>
        <Typography numberOfLines={1} type="subHeadlineSemiBold">
          {family.nickname}
        </Typography>
        {children}
      </View>

      {icon}
    </Container>
  );
};
