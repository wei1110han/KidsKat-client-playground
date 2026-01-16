import { PhoneActionsModal, Typography } from '@/components';

import { useData } from './useData';

import { styles } from './styles';

import { ScrollView } from 'react-native-gesture-handler';
import { View, ViewStyle } from 'react-native';
import { ReactNode } from 'react';

interface Props {
  id: number;
  style?: ViewStyle;

  renderNickname?: ReactNode;
  renderUnfriend?: ReactNode;
}

export const FamilyDetail = ({
  id,
  renderNickname,
  renderUnfriend,
  style,
}: Props) => {
  const { sections, phone, setPhone } = useData(id);

  return (
    <ScrollView style={[styles.list, style]}>
      {renderNickname}
      {sections.map(({ data, title, renderComponent }, index) => (
        <View
          key={title}
          style={[
            styles.section,
            !index && { marginTop: 28 },
            style && !index && { marginTop: 0 },
          ]}>
          <Typography type="subHeadlineSemiBold">{title}</Typography>

          <View style={styles.items}>
            {data.map(item => renderComponent(item as any, id))}
          </View>
        </View>
      ))}

      {renderUnfriend}

      <PhoneActionsModal
        phone={phone}
        visible={!!phone}
        onClose={() => setPhone('')}
      />
    </ScrollView>
  );
};
