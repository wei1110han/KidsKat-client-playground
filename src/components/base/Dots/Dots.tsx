import { ScrollView, View, ViewProps } from 'react-native';
import { Dot } from './components';
import { styles } from './styles';
import { ReactNode, useEffect, useRef } from 'react';

interface Props extends ViewProps {
  active: number;
  count: number;
  align?: 'center';
  scroll?: boolean;
}

export const Dots = ({
  active,
  count,
  align: justifyContent,
  scroll,
  ...rest
}: Props) => {
  const arr = Array.from({ length: count }, (_, index) => index);

  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (scroll) {
      scrollRef.current?.scrollTo({
        animated: true,
        x: (active === 1 ? 0 : active - 1) * 12,
      });
    }
  }, [active, scroll, count]);

  const render = (children: ReactNode[]) =>
    scroll ? (
      <ScrollView
        ref={scrollRef}
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        contentContainerStyle={styles.scrollContainer}
        horizontal
        style={styles.scroll}>
        {children}
      </ScrollView>
    ) : (
      <View {...rest} style={[styles.wrapper, { justifyContent }, rest.style]}>
        {children}
      </View>
    );

  return render(
    arr.map(index => (
      <Dot key={index} isActive={Math.ceil(active) === index} />
    )),
  );
};
