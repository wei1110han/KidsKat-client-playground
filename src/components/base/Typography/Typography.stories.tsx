import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StoryFn } from '@storybook/react';

import { Typography } from './Typography';

const sectionStyle = {
  paddingBottom: 24,
  borderBottomColor: '#DDE4EE',
  borderBottomWidth: 1,
};

const TypographyMeta = {
  title: 'components/base/Typography',
  component: Typography,
  args: {
    children: 'Hello world',
  },
  decorators: [
    (_Story: StoryFn) => (
      <ScrollView>
        <View style={sectionStyle}>
          <Text>Title</Text>
          <Typography type="title">Large - Semi Bold, 32</Typography>
          <Typography type="title" style={{ fontSize: 24 }}>
            Medium - Semibold/Medium, 24
          </Typography>
          <Typography type="title" style={{ fontSize: 20 }}>
            Small - Semibold, 20
          </Typography>
        </View>

        <View style={sectionStyle}>
          <Text>Headline</Text>
          <Typography type="headline" style={{ fontWeight: '500' }}>
            Medium, 17, 140%
          </Typography>
          <Typography type="headline" style={{ fontWeight: '600' }}>
            Semi Bold, 17, 140%
          </Typography>
          <Typography type="headline" style={{ fontWeight: 'bold' }}>
            Bold, 17, 140%
          </Typography>
        </View>

        <View style={sectionStyle}>
          <Text>Subheadline</Text>
          <Typography type="subHeadline">Regular, 15, 140%</Typography>
          <Typography type="subHeadline" style={{ fontWeight: '600' }}>
            Semi Bold, 15, 140%
          </Typography>
        </View>

        <View style={sectionStyle}>
          <Text>Body</Text>
          <Typography style={{ fontWeight: '600' }}>
            Semi Bold, 16, 140%
          </Typography>
          <Typography>Regular, 16, 140%</Typography>
          <Typography style={{ fontWeight: '500', fontSize: 14 }}>
            Small - Medium, 14, 130%
          </Typography>
        </View>

        <View style={sectionStyle}>
          <Text>Footnote</Text>
          <Typography type="footnote" style={{ fontWeight: '600' }}>
            Semi Bold, 13, 140%
          </Typography>
          <Typography type="footnote">Regular, 13, 140%</Typography>
        </View>

        <View style={sectionStyle}>
          <Text>Caption</Text>
          <Typography type="caption">Normal - Medium, 12, 140%</Typography>
          <Typography type="caption" style={{ fontWeight: '600' }}>
            Normal - Semi Bold, 12, 140%
          </Typography>
          <Typography type="caption" style={{ fontSize: 11 }}>
            Small - Medium, 11, 140%
          </Typography>
          <Typography
            type="caption"
            style={{ fontWeight: '600', fontSize: 11 }}>
            Small - Semi Bold, 11, 140%
          </Typography>
        </View>

        <View style={sectionStyle}>
          <Text>Button</Text>
          <Typography type="button">Normal - Semi Bold, 14, 140%</Typography>
          <Typography type="button" style={{ fontSize: 12 }}>
            Small - Semi Bold, 12, 140%
          </Typography>
        </View>
      </ScrollView>
    ),
  ],
};

export default TypographyMeta;

export const Basic = {};
