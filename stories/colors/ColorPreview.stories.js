import React from 'react';
import {ScrollView, View, Text} from 'react-native';
import {ColorPreview} from './ColorPreview';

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

const Colorsmeta = {
  title: 'colors',
  component: ColorPreview,
  decorators: [
    Story => (
      <ScrollView style={{padding: 8}}>
        <Text style={{fontSize: 32}}>Colors</Text>
        <View style={styles.container}>
          <Text style={styles.sectionTitle}>Main</Text>
          <View style={styles.section}>
            <ColorPreview name="For events & avatars" code={'#096FFD'} />
            <ColorPreview name="For events & avatars" code={'#FEA900'} />
            <ColorPreview name="For events & avatars" code={'#FF7B33'} />
            <ColorPreview name="For events & avatars" code={'#D70FDB'} />
          </View>
        </View>

        <View style={styles.container}>
          <Text style={styles.sectionTitle}>System</Text>
          <View style={styles.section}>
            <ColorPreview name="Text & buttons" code={'#2C2C2C'} />
            <ColorPreview name="Text & BG" code={'#FAFAFA'} darkText />
            <ColorPreview name="Stroke" code={'#EAEAEA'} darkText />
            <ColorPreview name="Disabled elements" code={'#979797'} />
            <ColorPreview name="Secondary text" code={'#565656'} />
            <ColorPreview name="Dark BG" code={'#F5F5F5'} darkText />
            <ColorPreview name="Tertiary text" code={'#808080'} />
            <ColorPreview name="Hints" code={'#AAAAAA'} />
            <ColorPreview name="Disabled text" code={'#D5D5D5'} />
          </View>
        </View>
      </ScrollView>
    ),
  ],
};

export default Colorsmeta;

export const Basic = {};
