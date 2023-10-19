import { VirtualizedList } from 'react-native';

import { Slide } from './components';
import { useScroll } from '../../../../../../hooks';
import { styles } from './styles';

export const Slider = () => {
  const { dates, onMomentumScrollEnd, ref } = useScroll();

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
      keyExtractor={(_, index) => dates[index]}
      renderItem={({ index }) => <Slide date={dates[index]} />}
    />
  );
};
