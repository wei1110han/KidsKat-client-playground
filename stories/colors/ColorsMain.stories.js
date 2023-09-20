import React from 'react';
import {ScrollView, View, Text} from 'react-native';
import {ColorPreview} from './ColorPreview';
import palette from '../../src/themes/palettes/light.palette';

const styles = {
  container: {
    paddingBottom: 16,
  },
  sectionTitle: {
    paddingVertical: 16,
  },
  section: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
};

const ColorsMeta = {
  title: 'colors/main',
  component: ColorPreview,
  decorators: [
    Story => (
      <ScrollView style={{padding: 8}}>
        <Text style={{fontSize: 32}}>Colors</Text>

        <View style={styles.container}>
          <Text style={styles.sectionTitle}>Main</Text>
          <View style={styles.section}>
            <ColorPreview
              name="For events & avatars"
              code={palette.background.blue}
            />
            <ColorPreview
              name="For events & avatars"
              code={palette.background.yellow}
            />
            <ColorPreview
              name="For events & avatars"
              code={palette.background.orange}
            />
            <ColorPreview
              name="For events & avatars"
              code={palette.background.pink}
            />
          </View>
        </View>
      </ScrollView>
    ),
  ],
};

export default ColorsMeta;

export const Main = {};
