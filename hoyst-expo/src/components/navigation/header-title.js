import React from 'react';
import { View, Text} from 'react-native';

export default class HeaderTitle extends React.Component {

  constructor(props) {
    super(props);
  }

  render() {

    return (
      <View style={{height: 75}}>
        <Text style={{fontSize: 18, textAlign: 'center'}}>{this.props.title}</Text>
        <Text style={{fontSize: 12, textAlign: 'center', color: '#757575'}}>{this.props.subTitle}</Text>
      </View>
    );
  }

}
