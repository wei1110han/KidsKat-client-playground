import { Avatar, Typography } from '@/components';

import { styles } from './styles';

import { Props } from '../interfaces';
import { Layout } from '../layout';

export const Slide1 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <Avatar size={76} />

      <Typography style={styles.title} type="titleRegular">
        A new way to{'\n'}invite your friends:-)
      </Typography>
    </Layout>
  );
};
