import { InviteSlideOnboarding } from '@/components';

import { Props } from '../interfaces';

import { Layout } from '../layout';

export const Slide4 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <InviteSlideOnboarding />{' '}
    </Layout>
  );
};
