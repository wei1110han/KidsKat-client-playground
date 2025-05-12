import React, { FC } from 'react';
import { View } from 'react-native';
import { Container, Typography } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { Group } from '@/bus/group';
import ShareIcon from '@/assets/icons/share.svg';
import { shareGroup } from '@/helpers/share';
import { formatCode } from '@/helpers/formatCode';
import { styles } from './styles';

interface Props {
  groupToShare: Group.Item;
}

export const ShareGroupCard: FC<Props> = ({ groupToShare }) => {
  const { passcode, code, name } = groupToShare || {
    passcode: 0,
    code: 0,
    name: '',
  };
  const share = () => shareGroup({ passcode, name, code: formatCode(code) });
  return (
    <Container gap="small" style={styles.container}>
      <Typography color="secondary" type="headlineLower">
        Others can join this group using:
      </Typography>
      <View style={styles.groupDescription}>
        <Typography color="secondary" type="headlineLower">
          {'\u2022'} Group code:{' '}
          <Typography color="pink" type="headlineLower">
            {formatCode(code)}
          </Typography>
        </Typography>
        <Typography color="secondary" type="headlineLower">
          {'\u2022'} Pass code:{' '}
          <Typography color="pink" type="headlineLower">
            {passcode}
          </Typography>
        </Typography>
      </View>
      <PrimaryButton
        leftIcon={ShareIcon}
        style={styles.button}
        onPress={share}
      />
    </Container>
  );
};
