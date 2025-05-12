import { View } from 'react-native';
import { Controller } from 'react-hook-form';
import { styles } from './styles';
import { Container, Typography, PrimaryButton } from '@/components';
import { Group } from '@/bus/group';
import { useData } from './useData';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PassCodeInput from './components/PassCodeInput';
import TimerView from '@/components/TimerView/TimerView';

interface Props {
  group: Group.Item;
  onConnect: (passcode: number) => Promise<void>;
  isMine?: boolean;
}

export const GroupCard = ({ group, onConnect, isMine }: Props) => {
  const { control, isValid, onSubmit, isDirty, canResend, timeLeft } = useData({
    onConnect,
  });

  return (
    <Container gap="small" isMargin style={styles.wrapper}>
      <View style={styles.content}>
        <View style={styles.groupName}>
          <Typography numberOfLines={1} type="subHeadlineSemiBold">
            {group.name}
          </Typography>
        </View>
        <View style={styles.code}>
          <Controller
            name="passcode"
            control={control}
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <PassCodeInput
                value={value}
                error={error?.message}
                onChangeText={onChange}
                placeholder="Pass code"
              />
            )}
          />
        </View>
        <Container gap="large">
          <PrimaryButton
            rightIcon={props => (
              <CheckMarkIcon {...props} height={15} width={15} />
            )}
            disabled={!canResend || !isValid || !isDirty}
            onPress={onSubmit}>
            Connect
          </PrimaryButton>
          <TimerView timeEstimate={timeLeft} isShow={!canResend} />
        </Container>
      </View>
    </Container>
  );
};
