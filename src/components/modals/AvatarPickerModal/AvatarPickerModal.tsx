import { Avatars } from '@/assets/icons/avatars';
import { Avatar, Container } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { PrimaryButton } from '@/components/buttons';

import CheckMark from '@/assets/icons/check-mark.svg';
import { useMemo, useState } from 'react';
import { Child } from '@/bus/child';
import { OPACITY } from '@/constants';

interface Props {
  onClose: () => void;
  visible: boolean;
  onChange: (value: number) => void;
  value: number;
  type: Child.Type;
}

export const AvatarPickerModal = ({
  onChange,
  value,
  type,
  ...rest
}: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(value);

  const { firstLine, secondLine } = useMemo(() => {
    const variations = Avatars[type];

    const firstLine = variations.slice(0, 4);
    const secondLine = variations.slice(4);

    return { firstLine, secondLine };
  }, [type]);

  const onSelect = () => {
    onChange(selectedIndex);
    rest.onClose();
  };

  return (
    <ActionSheetLayout title="Edit avatar" {...rest}>
      <View style={styles.content}>
        <Container
          gap="small"
          style={[styles.line, type === 'PET' && styles.pets]}>
          {firstLine.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={styles.button}
              activeOpacity={OPACITY.ACTIVE}
              onPress={() => setSelectedIndex(index)}>
              <Avatar
                type={type}
                variation={index}
                height={selectedIndex === index ? 64 : 45}
                width={selectedIndex === index ? 64 : 45}
              />
            </TouchableOpacity>
          ))}
        </Container>

        {!!secondLine.length && (
          <Container gap="small" style={styles.line}>
            {secondLine.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={styles.button}
                activeOpacity={OPACITY.ACTIVE}
                onPress={() => setSelectedIndex(index + 4)}>
                <Avatar
                  type={type}
                  variation={index + 4}
                  height={selectedIndex === index + 4 ? 64 : 45}
                  width={selectedIndex === index + 4 ? 64 : 45}
                />
              </TouchableOpacity>
            ))}
          </Container>
        )}

        <Container gap="small">
          <PrimaryButton
            onPress={onSelect}
            rightIcon={(props) => (
              <CheckMark {...props} height={16} width={16} />
            )}>
            Save
          </PrimaryButton>
        </Container>
      </View>
    </ActionSheetLayout>
  );
};
