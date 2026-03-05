import { Family } from '@/bus/family';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Container, Typography } from '@/components/base';
import { ReactNode, useMemo } from 'react';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import TimerIcon from '@/assets/icons/timer.svg';
import ChevronIcon from '@/assets/icons/chevron.svg';

import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { OPACITY } from '@/constants';

interface Props {
  family: Family.Item;
  onAdd: () => void;
  onPress?: () => void;
  isMine?: boolean;
}
type Icon = {
  [key in Family.Statuses]: ReactNode;
};

const getCount = (count: number, word: string) =>
  count ? `${count} ${word}` : '';

export const FamilyCard = ({ family, onAdd, onPress, isMine }: Props) => {
  const Icons: Icon = {
    REJECTED: (
      <IconButton disabled={isMine} onPress={onAdd} padding={1}>
        <PlusIcon color={palette.text.default} />
      </IconButton>
    ),
    ACCEPTED: onPress ? (
      <ChevronIcon color={palette.text.default} />
    ) : (
      <View style={styles.circle}>
        <CheckMarkIcon width={20} height={20} color={palette.text.white} />
      </View>
    ),
    PENDING: <TimerIcon color={palette.text.default} />,
    null: <></>,
  };

  const children = useMemo(() => {
    if (!family?.kids.length && !family?.parents.length) return;

    const children = getCount(family?.kids.length || 0, 'kids');
    const parents = getCount(family?.parents.length || 0, 'adults');

    return (
      <Typography type="footnote" color="tertiary">
        {children}
        {parents && children && ', '}
        {parents}
      </Typography>
    );
  }, [family]);

  const icon = Icons[`${family.friendshipStatus || 'REJECTED'}` as keyof Icon];

  return (
    <TouchableOpacity
      activeOpacity={OPACITY.ACTIVE}
      disabled={!onPress}
      onPress={onPress}>
      <Container gap="small" isMargin style={styles.wrapper}>
        <View style={styles.content}>
          <Typography numberOfLines={1} type="subHeadlineSemiBold">
            {family.nickname}
          </Typography>
          {children}
        </View>

        {!isMine && icon}
      </Container>
    </TouchableOpacity>
  );
};
