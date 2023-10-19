import { VirtualizedList } from 'react-native';

import { Slide } from './components';
import { Scroll, useScroll } from '../../../../../../hooks';
import { styles } from './styles';

interface Props {
  scroll: Scroll;
}

export const Slider = ({
  scroll: { dates, onMomentumScrollEnd, ref },
}: Props) => {
  return (
    <VirtualizedList
      style={styles.list}
      ref={ref}
      initialNumToRender={3}
      showsHorizontalScrollIndicator={false}
      horizontal
      pagingEnabled
      onMomentumScrollEnd={onMomentumScrollEnd}
      getItem={() => dates}
      getItemCount={() => 3}
      keyExtractor={(_, index) => dates[index].date}
      renderItem={({ index }) => <Slide date={dates[index]} />}
    />
  );
};
