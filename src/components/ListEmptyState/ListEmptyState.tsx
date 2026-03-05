import { FC } from 'react';
import { View } from 'react-native';
import { Typography } from '@/components/base';
import EmptyAnnouncementIcon from '@/assets/icons/waiting-for-new.svg';
import { styles } from './styles';

interface Props {
  label: string;
}

export const ListEmptyState: FC<Props> = ({ label }) => (
  <View style={styles.container}>
    <EmptyAnnouncementIcon />

    <Typography type="footnote" color="tertiary">
      {label}
    </Typography>
  </View>
);
