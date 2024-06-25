import { EventsSlideOnboarding } from '@/components';

import { Props } from '../interfaces';

import { Layout } from '../layout';

export const Slide3 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <EventsSlideOnboarding />
    </Layout>
  );
};
