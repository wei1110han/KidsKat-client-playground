import React, { useState } from 'react';
import { View } from 'react-native';
import { Switch } from './Switch';

const SwitchMeta = {
  title: 'components/base/Switch',
  component: Switch,
  decorators: [
    Story => {
      const [value, setValue] = useState(false);

      return (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            marginHorizontal: 24,
          }}>
          <Switch value={value} onChange={setValue} />
        </View>
      );
    },
  ],
};

export default SwitchMeta;

export const Basic = {
  args: {
    onChange: () => {},
  },
};
