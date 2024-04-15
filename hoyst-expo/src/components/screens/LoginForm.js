import React, { Component } from 'react';
import { View, ScrollView, Text, TextInput, ActivityIndicator, AsyncStorage, Linking, Picker, TouchableOpacity, Modal, Platform, Alert } from 'react-native';
import Button from 'react-native-button';
import _ from 'lodash';
import { connect } from 'react-redux';
import { emailChanged, passwordChanged, screenNameChanged, companyChanged, tradeChanged, loginUser } from '../../actions/';
import { Notifications } from 'expo-notifications';
import * as Permissions from 'expo-permissions';
import Constants from 'expo-constants';
import * as Segment from 'expo-analytics-segment';
import * as Sentry from 'sentry-expo';
import i18n from 'i18n-js';

class LoginForm extends Component {

  constructor(props) {
    super(props);
    this.state = {
      isNewUser: props.isNewUser || false,
      errorMsg: null,
      tradeModalVisible: false,
    }
  }


  onButtonSubmit() {

    const { navigate } = this.props.navigation;
    store.dispatch({
      type: 'LOAD_SPINNER'
    });
    // console.log('Submitted: ', `${this.props.email} ${this.props.password}`);

    // console.log('newUser')
    // console.log(this.state.isNewUser);

    if (this.state.isNewUser) {
      this._register();
    }else{
      this._signIn();
    }

  }

  _register() {
    // console.log('Run Registration');

    const { email, password, screen_name, company, trade } = this.props;

    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (email == '' || !re.test(email))
    {
        alert(i18n.t('valid_email_alert'));
        store.dispatch({
          type: 'REGISTRATION_FAILED'
        });
        return false;
    }

    if (password == '')
    {
        alert(i18n.t('present_password_alert'));
        store.dispatch({
          type: 'REGISTRATION_FAILED'
        });
        return false;
    }

    if (password.length < 6)
    {
        alert(i18n.t('valid_password_alert'));
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
        return false;
    }

    if (screen_name == '')
    {
        alert(i18n.t('present_user_name_alert'));
        store.dispatch({
          type: 'REGISTRATION_FAILED'
        });
        return false;
    }

    if (company == '')
    {
        alert(i18n.t('present_company_alert'));
        store.dispatch({
          type: 'REGISTRATION_FAILED'
        });
        return false;
    }

    if (trade == '')
    {
        alert(i18n.t('present_trade_alert'));
        store.dispatch({
          type: 'REGISTRATION_FAILED'
        });
        return false;
    }

    fetch(global.API_URI + '/users/', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        utf8: "✓",
        user: {
          email: email,
          password: password,
          password_confirmation: password,
          screen_name: screen_name,
          company: company,
          trade: trade
        },
        commit: "Sign up"
      })
    }).then((response) => {
      // console.log(response);
      if (response.status === 406) {
        // console.log('Request was malformed. Probably didn\'t include an email address');
        store.dispatch({
          type: 'REGISTRATION_FAILED'
        });
        this.setState({errorMsg: i18n.t('registration_failed_message')});
      } else if (response.status === 201){
        // console.log('Registration came through.');
        this._signIn();
      }else {
        store.dispatch({
          type: 'REGISTRATION_FAILED'
        });
        Sentry.setUser({
          email: this.props.email
        })
        Sentry.captureException(new Error('500 when trying to register.'));
      }

    });

  }

  _signIn(){
    // console.log('Run Sign in.')

    const { navigate } = this.props.navigation;
    const { email, password } = this.props;


    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (email == '' || !re.test(email))
    {
        alert(i18n.t('valid_email_alert'));
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
        return false;
    }

    if (password == '')
    {
        alert(i18n.t('present_password_alert'));
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
        return false;
    }

    fetch(global.API_URI + '/users/sign_in', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        user: {
          email,
          password
        }
      })
    }).then((response) => {
      // console.log(response);
      if (response.status === 401) {
        // console.log('AUTHENTICATION ERROR!!');
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
        this.setState({errorMsg: i18n.t('authentication_failed_message')});
      } else if(response.status === 200) {
        // console.log('SUCCESS!!');
        response.json().then(data => {
          // console.log(data);
          store.dispatch({
            type: 'LOGIN_USER_SUCCESS',
            payload: data
          });

          global.EMAIL = data.email;
          global.AUTH_TOKEN = data.auth_token;
          // console.log('is_operator: ' + is_operator);

          _storeUserData();

          registerForPushNotificationsAsync();

          Segment.identifyWithTraits(store.getState().auth.user_id.toString(), {
            "email": email
          });

          navigate('AppTab');

        });
      }
    });

    _storeUserData = async () => {
      try {
        // These things probably shouldn't be happening here, but they need to be done right after login.
        const auth_token = store.getState().auth.auth_token;
        const email = store.getState().auth.email;
        await AsyncStorage.setItem('Hoist:email', email);
        await AsyncStorage.setItem('Hoist:auth_token', auth_token);

        var is_operator = 'false';
        var roles = store.getState().auth.roles
        roles.map((role) => {
          if(role.name == 'operator'){
            is_operator = 'true';
          }
        });

        await AsyncStorage.setItem('Hoist:is_operator', is_operator);
        if(is_operator == 'true')
          await AsyncStorage.setItem('Hoist:user_mode', 'Operator'); // Need to set this so we can switch modes on the settings screen.
        else
          await AsyncStorage.setItem('Hoist:user_mode', 'Passenger');
      } catch (error) {
        Alert.alert("Error setting user");
        // console.log(error);
      }
    }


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
      });
    }
  }


  emailChanged(value) {
    const email = value.trim();
    this.props.emailChanged(email);
  }

  passwordChanged(value) {
    // console.log('Value:', value);
    this.props.passwordChanged(value.trim());
  }

  screenNameChanged(value) {
    this.props.screenNameChanged(value.trim());
  }

  companyChanged(value) {
    this.props.companyChanged(value.trim());
  }

  tradeChanged(value) {
    this.setState({trade: value});
    if(value)
      this.props.tradeChanged(value.trim());
  }


  renderError() {
    if (this.props.error) {
      return (
        <Text
          style={{
          textAlign: 'left',
          fontSize: 14,
          color: '#cc3333'
        }}
        >{this.state.errorMsg}</Text>
      );
    }
    return null;
  }

  renderButton() {

    let buttonText = i18n.t('login_button');

    if (this.state.isNewUser) {
      buttonText = i18n.t('create_account_button');
    }

    if (this.props.spinner) {
      return (
        <ActivityIndicator
          style={{ height: 80 }}
          size="large"
        />
      );
    }
      return (
        <Button
          style={{
            fontSize: 20,
            color: '#ffffff',
            backgroundColor: '#26a69a',
            padding: 15,
            marginTop: 20
          }}
          styleDisabled={{ color: 'red' }}
          onPress={this.onButtonSubmit.bind(this)}
        >
        {buttonText}
      </Button>
      );
  }

  _renderTradePicker(){

    return(
      <Picker
        selectedValue={this.props.trade}
        onValueChange={this.tradeChanged.bind(this)}>
        {Platform.OS === 'android' ? <Picker.Item label={i18n.t('TEXT_select_a_trade')} value={null} /> : <Picker.Item label="" value="" />}
        <Picker.Item label="Div 1 - General Contractor" value="Div 1 - General Contractor" />
        <Picker.Item label="Div 2 - Surveying" value="Div 2 - Surveying" />
        <Picker.Item label="Div 3 - Concrete" value="Div 3 - Concrete" />
        <Picker.Item label="Div 4 - Masonry" value="Div 4 - Masonry" />
        <Picker.Item label="Div 5 - Metals" value="Div 5 - Metals" />
        <Picker.Item label="Div 6 - Woods and Plastics" value="Div 6 - Woods and Plastics" />
        <Picker.Item label="Div 7 - Thermal and Moisture Protection" value="Div 7 - Thermal and Moisture Protection" />
        <Picker.Item label="Div 8 - Openings" value="Div 8 - Openings" />
        <Picker.Item label="Div 8 - Doors/Frames/Hardware" value="Div 8 - Doors/Frames/Hardware" />
        <Picker.Item label="Div 8 - Glass and Glazing" value="Div 8 - Glass and Glazing" />
        <Picker.Item label="Div 9 - Finishes" value="Div 9 - Finishes" />
        <Picker.Item label="Div 9 - Drywall" value="Div 9 - Drywall" />
        <Picker.Item label="Div 9 - Stucco" value="Div 9 - Stucco" />
        <Picker.Item label="Div 9 - Tiling" value="Div 9 - Tiling" />
        <Picker.Item label="Div 9 - Ceilings" value="Div 9 - Ceilings" />
        <Picker.Item label="Div 9 - Flooring" value="Div 9 - Flooring" />
        <Picker.Item label="Div 9 - Painting and Coatings" value="Div 9 - Painting and Coatings" />
        <Picker.Item label="Div 10 - Specialties" value="Div 10 - Specialties" />
        <Picker.Item label="Div 11 - Equipment" value="Div 11 - Equipment" />
        <Picker.Item label="Div 12 - Furnishings" value="Div 12 - Furnishings" />
        <Picker.Item label="Div 13 - Special Construction" value="Div 13 - Special Construction" />
        <Picker.Item label="Div 14 - Conveying Systems" value="Div 14 - Conveying Systems" />
        <Picker.Item label="Div 21 - Fire Suppression" value="Div 21 - Fire Suppression" />
        <Picker.Item label="Div 22 - Plumbing" value="Div 22 - Plumbing" />
        <Picker.Item label="Div 23 - HVAC" value="Div 23 - HVAC" />
        <Picker.Item label="Div 26 - Electrical" value="Div 26 - Electrical" />
        <Picker.Item label="Div 27 - Low Voltage" value="Div 27 - Low Voltage" />
        <Picker.Item label="Div 31 - Earthwork" value="Div 31 - Earthwork" />
        <Picker.Item label="Div 32 - Exterior Improvements" value="Div 32 - Exterior Improvements" />
        <Picker.Item label="Div 33 - Utilities" value="Div 33 - Utilities" />
        <Picker.Item label="Other" value="Other" />
      </Picker>
    );

  }

  render() {

    if (this.state.isNewUser){
      return (
        <ScrollView keyboardShouldPersistTaps="always" style={styles.viewStyle}>
          <Text style={styles.brandingText}>Hoyst</Text>

          <Text style={styles.titleText}>{i18n.t('create_account_button')}</Text>

          {this.renderError()}
          <Text style={styles.textLabel}>{i18n.t('email_address_label')}</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={this.emailChanged.bind(this)}
            value={this.props.email}
            keyboardType='email-address'
          />

          <Text style={styles.textLabel}>{i18n.t('CREATE_ACCOUNT_password_label')}</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={this.passwordChanged.bind(this)}
            value={this.props.password}
            secureTextEntry
          />

          <Text style={styles.textLabel}>{i18n.t('user_name_label')}</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={this.screenNameChanged.bind(this)}
            value={this.props.screen_name}
          />

          <Text style={styles.textLabel}>{i18n.t('LABEL_company')}</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={this.companyChanged.bind(this)}
            value={this.props.company}
          />

          <Text style={styles.textLabel}>{i18n.t('trade_label')}</Text>
          {Platform.OS === 'ios' ?
            <TouchableOpacity onPress={() => this.setState({tradeModalVisible: true})}>
              <Text style={[styles.textInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{this.props.trade}</Text>
            </TouchableOpacity>
          : this._renderTradePicker()
          }


          <Modal
          animationType="slide"
          transparent
          visible={this.state.tradeModalVisible}
          onRequestClose={() => {alert("Modal has been closed.")}}
          >
            <TouchableOpacity style={{flex: 5}} onPress={() => this.setState({tradeModalVisible: false})}></TouchableOpacity>
            <View style={{backgroundColor: '#ccc', flex: 2}}>
              {this._renderTradePicker()}
            </View>
          </Modal>

          {this.renderButton()}

          <View style={{marginTop: 30, marginBottom: 500}}>
            <Button style={styles.optionButton} onPress={() => this.setState({isNewUser: false, errorMsg: null})}>{i18n.t('already_have_account_button')}</Button>
          </View>

        </ScrollView>
      );
    }else {
      return (
        <ScrollView keyboardShouldPersistTaps="always" style={styles.viewStyle}>
          <Text style={styles.brandingText}>Hoyst</Text>

          <Text style={styles.titleText}>{i18n.t('login_button')}</Text>

          {this.renderError()}
          <Text style={styles.textLabel}>{i18n.t('email_address_label')}</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={this.emailChanged.bind(this)}
            value={this.props.email}
            keyboardType='email-address'
          />

          <Text style={styles.textLabel}>{i18n.t('password_label')}</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={this.passwordChanged.bind(this)}
            value={this.props.password}
            secureTextEntry
          />

          {this.renderButton()}

          <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 30}}>
            <Button style={styles.optionButton} onPress={() => Linking.openURL(global.API_URI + '/users/password/new')}>{i18n.t('forgot_password_button')}</Button>
            <Button style={styles.optionButton} onPress={() => this.setState({isNewUser: true, errorMsg: null})}>{i18n.t('create_account_button')}</Button>
          </View>

          <View style={{marginTop: 50, marginBottom: 500}}>
            <Text style={{fontSize: 12, fontWeight: '300', color: '#555'}} >App Version: {Constants.manifest.version}</Text>
            { Sentry.options ?
            <Text style={{fontSize: 12, fontWeight: '300', color: '#555'}} >Release: {Sentry.options.release}</Text>
            : null }
          </View>

        </ScrollView>
      );
    }
  }
}

const styles = {
  viewStyle: {
    marginTop: 30,
    padding: 30,
  },
  baseText: {
    fontFamily: 'Roboto',
  },
  textLabel: {
    fontSize: 12,
    marginTop: 20,
  },
  textInput: {
    marginTop: 5,
    height: 50,
    paddingLeft: 10,
    borderColor: '#ccc',
    color: '#444',
    borderWidth: Platform.OS === 'ios' ? 1 : 0
  },
  brandingText: {
    marginBottom: 30,
    fontWeight: '700',
    fontSize: 45,
    color: '#444'
  },
  titleText: {
    marginBottom: 20,
    fontWeight: '100',
    fontSize: 30
  },
  optionButton: {
    fontWeight: '500',
    fontSize: 14,
    color: '#444'
  }
};

const mapStateToProps = (state) => {
  return {
    email: state.auth.email,
    password: state.auth.password,
    screen_name: state.auth.screen_name,
    company: state.auth.company,
    trade: state.auth.trade,
    error: state.auth.errorFlag,
    spinner: state.auth.spinner
  };
};

export default connect(mapStateToProps, { emailChanged, passwordChanged, screenNameChanged, companyChanged, tradeChanged, loginUser })(LoginForm);
