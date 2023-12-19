import { Family, familyActions } from '@/bus/family';
import { Container, IconButton, Input, Typography } from '@/components';
import { useState } from 'react';

import CheckMark from '@/assets/icons/check-mark.svg';
import palette from '@/themes/palettes/light.palette';
import { useAppDispatch } from '@/hooks';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { styles } from './styles';

interface Props {
  family: Family.Detail | null;
}

export const NicknameField = ({ family }: Props) => {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState(family?.nickname || '');

  const validator = () => {
    if (!value) return "Nickname can't be empty";
    if (value.length > 20) return 'Nickname is too long';
  };

  const isCanBeSaved = () => {
    if (family?.nickname !== value && !!value && value.length < 20) return true;
  };

  const onSave = async () => {
    const response = await dispatch(
      familyActions.updateMyDetailAsync({ nickname: value }),
    ).unwrap();

    if (isApiError(response)) {
      showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
  };

  return (
    <Container gap="small" style={styles.wrapper}>
      <Typography type="subHeadlineSemiBold">Family Nickname</Typography>
      <Input
        value={value}
        onChangeText={setValue}
        error={validator()}
        rightIcon={
          isCanBeSaved() && (
            <IconButton padding={8} onPress={onSave}>
              <CheckMark height={14} width={14} color={palette.text.default} />
            </IconButton>
          )
        }
      />
    </Container>
  );
};
