import { HeadingToSlideOnboarding } from '@/components';

import { Props } from '../interfaces';

import { Layout } from '../layout';

export const Slide5 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <HeadingToSlideOnboarding />
    </Layout>
  );
};
