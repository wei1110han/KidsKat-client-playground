import { OpenHouseSlideOnboarding } from '@/components';

import { Props } from '../interfaces';

import { Layout } from '../layout';

export const Slide6 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext} buttonTitle="Home page">
      <OpenHouseSlideOnboarding />
    </Layout>
  );
};
