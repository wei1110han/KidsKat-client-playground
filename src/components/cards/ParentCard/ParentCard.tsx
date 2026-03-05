import { User } from '@/bus/user';
import { Avatar, TagLabel, Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { IconButton } from '@/components/buttons';
import EditIcon from '@/assets/icons/edit.svg';
import { useMemo } from 'react';
import { parse } from 'libphonenumber-js';
import { COUNTRY_CODES, OPACITY } from '@/constants';
import { formatWithMask } from 'react-native-mask-input';

interface Props {
  onPressEdit: () => void;

  onPhoneAction: (phone: string) => void;

  parent: User.Detail;
  isCanEdit: boolean;
  isMe: boolean;
  isSubscriptionKeeper?: boolean;
}

export const ParentCard = ({
  onPressEdit,
  parent,
  isCanEdit,
  onPhoneAction,
  isMe,
  isSubscriptionKeeper,
}: Props) => {
  const phone = useMemo(() => {
    const parsed = parse(parent.phoneNumber);
    const phone = parent.phoneNumber.split(' ')[1];

    const code = COUNTRY_CODES.find(
      ({ country }) => country === parsed.country,
    );

    if (!code) return parent.phoneNumber;

    return `${code.code} ${
      formatWithMask({
        text: phone !== parsed.phone ? phone : parsed.phone,
        mask: code.mask,
      }).masked
    }`;
  }, [parent.phoneNumber]);

  return (
    <View style={styles.wrapper}>
      <Avatar variation={1} height={40} width={40} type={'PARENT'} />
      <View style={styles.content}>
        <Typography
          style={{ lineHeight: 18 }}
          type="subHeadline"
          numberOfLines={1}>
          {parent.name}
        </Typography>

        <TouchableOpacity
          onPress={() => onPhoneAction(phone)}
          activeOpacity={OPACITY.ACTIVE}>
          <Typography
            style={{ lineHeight: 14 }}
            color="tertiary"
            type="footnote">
            {phone}
          </Typography>
        </TouchableOpacity>
      </View>
      <View style={styles.labels}>
        {isSubscriptionKeeper && (
          <TagLabel backgroundColor={palette.colors.pink} textColor={'white'}>
            S
          </TagLabel>
        )}

        {isMe && (
          <TagLabel backgroundColor={palette.colors.yellow} textColor={'white'}>
            me
          </TagLabel>
        )}
      </View>

      {isCanEdit && (
        <IconButton onPress={onPressEdit} padding={4}>
          <EditIcon color={palette.text.hints} />
        </IconButton>
      )}
    </View>
  );
};
