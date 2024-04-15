import React, { Component } from 'react';
import { View, Text, ActivityIndicator, AsyncStorage, TouchableHighlight, Alert} from 'react-native';
import { StackActions } from 'react-navigation';
import { Notifications } from 'expo-notifications';
import Constants from 'expo-constants';
import * as Permissions from 'expo-permissions';
import * as Segment from 'expo-analytics-segment';
import { Divider } from "react-native-elements";
import { Entypo } from '@expo/vector-icons';
import i18n from 'i18n-js';

export default class SettingsScreen extends Component {
  static navigationOptions = ({ navigation }) => ({
    header: null
  });

  constructor(props) {
    super(props);
    this.state = {
      email: store.getState().auth.email,
      is_operator: false,
      user_mode: 'Passenger',
    }
  }

  componentDidMount() {
    this.mounted = true;
    Segment.identifyWithTraits(store.getState().auth.user_id.toString(), {
      "email": store.getState().auth.email
    });

    AsyncStorage.getItem('Hoist:is_operator').then((is_operator) => {
      if (is_operator == 'true')
        this.setState({is_operator: true});
    });

    AsyncStorage.getItem('Hoist:user_mode').then((user_mode) => {
      this.setState({user_mode: user_mode});
    });

  }

  _onLogoutButtonSubmit() {
    fetch(global.API_URI + '/users/sign_out', {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      _removeUserData();
    });

    _removeUserData = async () => {
      try {
        await AsyncStorage.removeItem('Hoist:auth_token');
        await AsyncStorage.removeItem('Hoist:email');
        await AsyncStorage.removeItem('Hoist:is_operator');
        await AsyncStorage.removeItem('Hoist:user_mode');
        this.setState({email: null}, () => {
          this.props.navigation.dispatch(StackActions.popToTop());
          this.props.navigation.navigate('AuthTab');
          store.dispatch({
            type: 'LOGOUT'
          });
        });
        global.EMAIL = null;
        global.AUTH_TOKEN = null;
      } catch (error) {
        Alert.alert("Error setting user");
        console.log(error);
      }
    }

  }

  _onSwitchRoles(){
    if(this.state.user_mode == 'Operator' ){
      this.setState({user_mode: 'Passenger'});
      AsyncStorage.setItem('Hoist:user_mode', 'Passenger');
    }else{
      this.setState({user_mode: 'Operator'});
      AsyncStorage.setItem('Hoist:user_mode', 'Operator');
    }
  }

  _updatePushNotificationToken(){

    registerForPushNotificationsAsync().then(()=> setTimeout( () => this.setState({loadingNotification: false}), 1000));

    async function registerForPushNotificationsAsync() {

      const { existingStatus } = await Permissions.getAsync(Permissions.NOTIFICATIONS);
      let finalStatus = existingStatus;

      // only ask if permissions have not already been determined, because
      // iOS won't necessarily prompt the user a second time.
      if (existingStatus !== 'granted') {
        // Android remote notification permissions are granted during the app
        // install, so this will only ask on iOS
        const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
        finalStatus = status;
      }

      // Stop here if the user did not grant permissions
      if (finalStatus !== 'granted') {
        Alert.alert('Notifications are disabled.', 'To receive push notifications, you need to enable them in your device settings, and try again.')
        return;
      }

      // Get the token that uniquely identifies this device
      let token = await Notifications.getExpoPushTokenAsync();

      // POST the token to our backend so we can use it to send pushes from there
      return fetch(global.API_URI + '/admin/users/' + store.getState().auth.user_id + '/set_expo_push_token', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': store.getState().auth.email,
          'X-User-Token': store.getState().auth.auth_token
        },
        body: JSON.stringify({
          expo_push_token: {
            value: token,
           }
        }),
      }).then((response) => {
        if (response.status === 200){
          Alert.alert("Push Token Set");
        }else{
          Alert.alert("Something went wrong", "Push Token NOT Set");
        }
      });
    }
  }

  render() {
    const {goBack} = this.props.navigation;
    return (
      <View style={{backgroundColor: '#fff', flex: 1}}>
        <View style={{paddingLeft: 20, paddingTop: 55, paddingBottom: 15, backgroundColor: '#F5F5F5'}}>

          <TouchableHighlight underlayColor='transparent' onPress={() => goBack()}>
            <View>
              <Text style={{fontSize: 30, fontWeight: '700'}}>
                <Entypo name="chevron-left" size={25} />
                Settings
              </Text>
            </View>
          </TouchableHighlight>


          <Text style={{fontSize: 14}}>{this.state.email}</Text>
        </View>
        <Divider style={{ backgroundColor: '#d0d0d0' }} />

        { this.state.is_operator ?
          <View>
            <Text style={{fontSize: 20, paddingLeft: 20, marginTop: 30}}>You are in {this.state.user_mode} mode</Text>
            <Divider style={{ backgroundColor: '#d0d0d0', marginTop: 10 }} />
            <View style={{paddingTop: 15, paddingBottom: 15, paddingLeft: 20, backgroundColor: '#f5f5f5'}}>
              <TouchableHighlight onPress={this._onSwitchRoles.bind(this)} underlayColor='transparent'><Text style={{fontSize: 16}}>Switch to {this.state.user_mode == 'Operator' ? 'Passenger': 'Operator'} mode.</Text></TouchableHighlight>
            </View>
            <Divider style={{ backgroundColor: '#d0d0d0' }} />
          </View>
        : null }


        <Divider style={{ backgroundColor: '#d0d0d0', marginTop: 25 }} />
        <View style={{paddingHorizontal: 20, paddingVertical: 15, backgroundColor: '#f5f5f5', flexDirection: 'row', justifyContent: 'flex-start'}}>
          {this.state.loadingNotification ? <ActivityIndicator style={{ height: 20, marginRight: 5 }} size="small" /> : null}
          <TouchableHighlight onPress={() => { this.setState({loadingNotification: true}, ()=> this._updatePushNotificationToken()); } } underlayColor='transparent'><Text style={{fontSize: 16}}>Update notification token</Text></TouchableHighlight>
        </View>
        <Divider style={{ backgroundColor: '#d0d0d0'}} />

        <Divider style={{ backgroundColor: '#d0d0d0', marginTop: 25 }} />
        <View style={{paddingTop: 15, paddingBottom: 15, paddingLeft: 20, backgroundColor: '#f5f5f5'}}>
          <TouchableHighlight onPress={this._onLogoutButtonSubmit.bind(this)} underlayColor='transparent'><Text style={{fontSize: 16}}>{i18n.t('TEXT_log_out')}</Text></TouchableHighlight>
        </View>
        <Divider style={{ backgroundColor: '#d0d0d0' }} />

        <View style={{marginBottom: 10, paddingHorizontal: 20, marginTop:50}}>
          <Text style={{fontSize: 12, fontWeight: '300', color: '#555'}} >App Version: {Constants.manifest.version}</Text>
          { Constants.manifest.revisionId ?
          <Text style={{fontSize: 12, fontWeight: '300', color: '#555'}} >Release: {Constants.manifest.revisionId}</Text>
          : null }
        </View>

      </View>
    );
  }
}
