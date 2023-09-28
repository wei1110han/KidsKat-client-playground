import { Avatars } from '@/assets/icons/avatars';
import { Avatar, Container } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { PrimaryButton } from '@/components/buttons';

import CheckMark from '@/assets/icons/check-mark.svg';
import { useState } from 'react';

interface Props {
  onClose: () => void;
  visible: boolean;
  onChange: (value: number) => void;
  value: number;
}

export const AvatarPickerModal = ({ onChange, value, ...rest }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(value);

  const onSelect = () => {
    onChange(selectedIndex);
    rest.onClose();
  };

  return (
    <ActionSheetLayout title="Edit avatar" {...rest}>
      <View style={styles.content}>
        <Container gap="small" style={styles.line}>
          {Avatars.slice(0, 4).map((_, index) => (
            <TouchableOpacity
              key={index}
              style={styles.button}
              activeOpacity={0.6}
              onPress={() => setSelectedIndex(index)}>
              <Avatar type={index} size={selectedIndex === index ? 48 : 40} />
            </TouchableOpacity>
          ))}
        </Container>

        <Container gap="small" style={styles.line}>
          {Avatars.slice(4).map((_, index) => (
            <TouchableOpacity
              key={index}
              style={styles.button}
              activeOpacity={0.6}
              onPress={() => setSelectedIndex(index + 4)}>
              <Avatar
                type={index + 4}
                size={selectedIndex === index + 4 ? 48 : 40}
              />
            </TouchableOpacity>
          ))}
        </Container>

        <Container gap="small">
          <PrimaryButton
            onPress={onSelect}
            rightIcon={props => (
              <CheckMark {...props} height={16} width={16} />
            )}>
            Save
          </PrimaryButton>
        </Container>
      </View>
    </ActionSheetLayout>
  );
};
