import { Event } from '@/bus/event';
import { Container } from '@/components/base';
import { IconButton, TertiaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';

import InfoIcon from '@/assets/icons/info.svg';

import { styles } from './styles';

import { useState } from 'react';
import { EventTypeButton, HintModal } from './components';
import { View } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;

  onNext: (type: Event.Types) => void;
  onOpenCopy: () => void;
}

export const TypePickerForm = ({ onNext, onOpenCopy, ...rest }: Props) => {
  const [isOpenedHints, setIsOpenedHints] = useState(false);

  return (
    <ActionSheetLayout
      {...rest}
      rightIcon={
        <IconButton padding={4} onPress={() => setIsOpenedHints(true)}>
          <InfoIcon />
        </IconButton>
      }
      title="New event">
      <Container gap="small" style={styles.content}>
        <View style={styles.row}>
          <EventTypeButton
            onPress={() => onNext('OPEN_HOUSE')}
            type="OPEN_HOUSE"
            flex={1}
          />
          <EventTypeButton
            onPress={() => onNext('HEADING_TO')}
            type="HEADING_TO"
            flex={1}
          />
        </View>
        <EventTypeButton onPress={() => onNext('INVITE')} type="INVITE" />

        <TertiaryButton
          onPress={() => setIsOpenedHints(true)}
          rightIcon={props => <InfoIcon {...props} width={20} height={20} />}>
          Which one to use?
        </TertiaryButton>
        {/* 
        <SecondaryButton rightIcon={CopyFromIcon} onPress={onOpenCopy}>
          Copy existing
        </SecondaryButton> */}
      </Container>

      <HintModal
        visible={isOpenedHints}
        onClose={() => setIsOpenedHints(false)}
      />
    </ActionSheetLayout>
  );
};
