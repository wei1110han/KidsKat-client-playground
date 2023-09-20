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
  title: 'colors/system',
  component: ColorPreview,
  decorators: [
    Story => (
      <ScrollView style={{padding: 8}}>
        <Text style={{fontSize: 32}}>Colors</Text>

        <View style={styles.container}>
          <Text style={styles.sectionTitle}>System</Text>
          <View style={styles.section}>
            <ColorPreview name="Text & buttons" code={palette.text.default} />
            <ColorPreview
              name="Text & BG"
              code={palette.background.default}
              darkText
            />
            <ColorPreview name="Stroke" code={palette.icon.stroke} darkText />
            <ColorPreview
              name="Disabled elements"
              code={palette.background.disabled}
            />
            <ColorPreview name="Secondary text" code={palette.text.secondary} />
            <ColorPreview
              name="Dark BG"
              code={palette.background.dark}
              darkText
            />
            <ColorPreview name="Tertiary text" code={palette.text.tertiary} />
            <ColorPreview name="Hints" code={palette.text.hints} />
            <ColorPreview
              name="Disabled text"
              code={palette.background.disabled}
              code={palette.text.disabled}
            />
          </View>
        </View>
      </ScrollView>
    ),
  ],
};

export default ColorsMeta;

export const System = {};
