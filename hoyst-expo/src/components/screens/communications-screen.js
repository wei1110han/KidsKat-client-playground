import React, { Component } from 'react';
import { View, ScrollView, Text, TextInput, FlatList, SectionList, Alert, Modal, ActivityIndicator, TouchableHighlight, TouchableOpacity, AsyncStorage, Platform } from 'react-native';
import * as Expo from 'expo';
import { Button } from "react-native-elements";
import ActionButton from 'react-native-action-button';
import DateTimePicker from 'react-native-modal-datetime-picker';
import HeaderTitle from '../navigation/header-title';
import Styles from '../../constants/styles'
import { Entypo } from '@expo/vector-icons';
import _ from 'lodash';
import moment from 'moment';
import * as Sentry from 'sentry-expo';
import i18n from 'i18n-js';
import { Appearance } from 'react-native-appearance';


export default class CommunicationsListScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      building: props.navigation.state.params.building,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      is_new_communication_modal_visible: false,
      is_expire_time_picker_visible: false,
      is_start_time_picker_visible: false,
      new_alert_body: null,
      new_alert_start_datetime: moment(),
      new_alert_end_datetime: moment().hours(23),
      alerts: props.navigation.state.params.building.alerts,
      is_alerts_loading: false,
    };
  }

  static navigationOptions = ({ navigation }) => ({
    title: `${navigation.state.params.building.name}`,
    headerTitle: <HeaderTitle title='Blasts' subTitle={navigation.state.params.building.name} />,
    safeAreaInsets: { top: 50 },
    headerLeft:
        (<TouchableOpacity onPress={() => {navigation.goBack()}}>
          <View style={{flex: 1, flexDirection: 'row', marginLeft: 10, paddingTop: 20 }}>
            { Platform.OS === 'ios'  ? <View style={{width: 90, flex: 1, flexDirection: 'row'}}><Entypo name="chevron-thin-left" color="#0679FB" size={25} /><Text style={{fontSize: 18, color: '#0679FB', paddingTop: 2}}>{i18n.t('NAVIGATION_BACK_general')}</Text></View> : <Entypo name="arrow-long-left" color="#000000" size={30} /> }
          </View>
        </TouchableOpacity>
      )
  });


  _fetchActiveAlerts() {

    this.setState({is_alerts_loading: true});

    fetch(global.API_URI + '/buildings/' + this.state.building.id + '/alerts', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      // console.log(response);
      if (response.status === 401) {
        // console.log('AUTHENTICATION ERROR!!');
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
      } else if (response.status === 200){

        response.json().then(data => {
          this.setState({alerts: data, is_alerts_loading: false});
        });
      } else{
        Sentry.setUser({
          email: this.state.email
        })
        Sentry.captureException(new Error('500 on the blasts list page.'));
      }
    });
  }

  _deleteAlert(alert_id) {

    fetch(global.API_URI + '/alerts/' + alert_id, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      // console.log(response);
      if (response.status === 401) {
        // console.log('AUTHENTICATION ERROR!!');
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
      } else if (response.status === 204){
        Alert.alert('Alert Deleted');
        this._fetchActiveAlerts();
      } else{
        Sentry.setUser({
          email: this.state.email
        })
        Sentry.captureException(new Error('500 on the communications list page.'));
      }
    });
  }

  _validateAlert(){

    if (!this.state.new_alert_body || this.state.new_alert_body.trim() === ''){
      alert('Message cannot be blank.');
      return false;
    }

    if (!this.state.new_alert_start_datetime || !this.state.new_alert_end_datetime)
    {
      alert(i18n.t('ALERT_start_and_end_times_required'));
      return false;
    }


    if (this.state.new_alert_end_datetime < moment())
    {
      alert('The blast has to expire in the future. Change the expiry time.');
      return false;
    }


    Alert.alert(
      'Ready? You are about to send a blast to everyone in the field.',
      null,
      [
        {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
        {text: 'Send blast to the field.', onPress: () => { this._sendAlert() }},
      ]
    )

  }

  _sendAlert(){

    fetch(global.API_URI + '/buildings/' + this.state.building.id + '/alerts', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      },
      body: JSON.stringify({
        body: this.state.new_alert_body,
        start_time: this.state.new_alert_start_datetime,
        end_time: this.state.new_alert_end_datetime,
        building_id: this.state.building.id,
        user_id: store.getState().auth.user_id,
      })
    }).then((response) => {
      // console.log(response);
      if (response.status === 401) {
        // console.log('AUTHENTICATION ERROR!!');
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
      } else if (response.status === 201){

        response.json().then(data => {
          Alert.alert(
            'Blast sucessfully sent.',
            null,
            [
              {text: 'OK', onPress: () => {this.setState({is_new_communication_modal_visible: false}) }},
            ]
          );
          this._fetchActiveAlerts();
        });
      } else{
        Sentry.setUser({
          email: this.state.email
        })
        Sentry.captureException(new Error('500 on the blast list page sending alert.'));
      }
    });

  }

  render() {

    const colorScheme = Appearance.getColorScheme();


    return (

      <View style={{flex: 1}}>

        <View style={{marginLeft: 15, marginRight: 15}}>
          <Text style={[styles.heading, {marginBottom: 5, fontWeight: '600', color: '#000'}]}>Active Field Blasts</Text>

          <FlatList
            data={this.state.alerts}
            refreshing={this.state.is_alerts_loading}
            keyExtractor={(item, index) => item.id.toString()}
            renderItem={({item}) => {
              return (
                <View style={{padding: 15, marginBottom: 15, backgroundColor: '#fffcd6', borderRadius: 5, borderColor: '#ffe7d6', borderWidth: 1}}>
                  <Text style={{fontWeight: '800'}}>{item.body}</Text>
                  <View style={{marginTop: 10, flexDirection: 'row', justifyContent: 'space-between'}}>
                      <View style={{flex: 1}}>
                        <Text>Active until: {moment(item.end_time).format('M/D h:ma')}</Text>
                      </View>
                    <Button
                      style={{flex: 1, marginHorizontal: 15}}
                      buttonStyle={{padding: 4}}
                      title='Delete'
                      onPress={() => {
                        Alert.alert(
                          'Are you sure you want to delete this blast?',
                          null,
                          [
                            {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
                            {text: 'Delete this blast', onPress: () => { this._deleteAlert(item.id) }},
                          ]
                        )
                      }}></Button>
                  </View>
                </View>
              )
            }}
          />

        </View>


        <ActionButton buttonColor="#f76313" onPress={() => this.setState({is_new_communication_modal_visible: true}) }>
        </ActionButton>

        <Modal
          animationType="slide"
          transparent={false}
          visible={this.state.is_new_communication_modal_visible}
          onRequestClose={() => {
            alert('Modal has been closed.');
          }}>
          <ScrollView>

            <View style={{paddingTop: 30, paddingBottom: 20, paddingLeft: 15, paddingRight: 15, backgroundColor: '#f76313'}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <TouchableOpacity onPress={() => this.setState({is_new_communication_modal_visible: false} )}>
                  <View>
                    <Entypo name="cross" color="#fff" size={25} />
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                onPress={() => {
                  Alert.alert(
                    'Ready? You are about to send a blast to everyone in the field.',
                    null,
                    [
                      {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
                      {text: 'Send blast to the field.', onPress: () => {this._validateAlert() }},
                    ]
                  )
                }}>
                </TouchableOpacity>

              </View>
              <Text style={{fontSize: 36, fontWeight: '600', marginTop: 30, color: '#fff' }}>New Blast</Text>
            </View>

            <View style={{padding: 15, paddingTop: 0}}>


              <Text style={styles.textLabel}>MESSAGE</Text>
              <TextInput
                style={styles.textInput}
                onChangeText={(value) => this.setState({new_alert_body: value})}
                value={this.state.new_alert_body}
                keyboardType='default'
              />

              <Text style={styles.textLabel}>STARTS AT</Text>
              <TouchableOpacity onPress={() => {this.setState({is_start_time_picker_visible: true});}  }>
                <Text style={[styles.DateTimePickerInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{moment(this.state.new_alert_start_datetime).format('MM/DD hh:mma')}</Text>
              </TouchableOpacity>

              <DateTimePicker
                isVisible={this.state.is_start_time_picker_visible}
                isDarkModeEnabled={colorScheme === 'dark'}
                onConfirm={(value) => {
                    this.setState({ new_alert_start_datetime: value, is_start_time_picker_visible: false});
                  }
                }
                onCancel={() => this.setState({is_expire_time_picker_visible: false})}
                date={ new Date() }
                mode='datetime'
                minuteInterval={30}
                is24Hour={false}
              />

              <Text style={styles.textLabel}>EXPIRES ON</Text>
              <TouchableOpacity onPress={() => {this.setState({is_expire_time_picker_visible: true});}  }>
                <Text style={[styles.DateTimePickerInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{moment(this.state.new_alert_end_datetime).format('MM/DD hh:mma')}</Text>
              </TouchableOpacity>

              <DateTimePicker
                isVisible={this.state.is_expire_time_picker_visible}
                isDarkModeEnabled={colorScheme === 'dark'}
                onConfirm={(value) => {
                    this.setState({ new_alert_end_datetime: value, is_expire_time_picker_visible: false});
                  }
                }
                onCancel={() => this.setState({is_expire_time_picker_visible: false})}
                date={ new Date() }
                mode='datetime'
                minuteInterval={30}
                is24Hour={false}
              />

            </View>

            <View style={{marginTop: 40, marginBottom: 500}}>
              <Button
                title='Send blast'
                backgroundColor='#f76313'
                style={{marginHorizontal: 15}}
                onPress={() => {this._validateAlert()}}></Button>
              </View>
          </ScrollView>
        </Modal>

      </View>

    )

  }


}

const styles = {
  listItemContainer: {
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#E0E0E0',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  listItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    paddingLeft: 15,
    paddingTop: 10,
    paddingBottom: 5,
  },
  heading: {
    marginTop: 20,
    marginBottom: -5,
    fontSize: 16,
    fontWeight: '400',
    color: '#999',
  },
  textLabel: {
    fontSize: 12,
    marginTop: 20,
  },
  DateTimePickerInput: {
    marginTop: 5,
    height: 50,
    paddingLeft: 10,
    borderColor: '#ccc',
    color: '#444',
    borderWidth: 1,
  },
  textInput: {
    marginTop: 5,
    height: 50,
    paddingLeft: 10,
    borderColor: '#ccc',
    color: '#444',
    borderWidth: Platform.OS === 'ios' ? 1 : 0
  }
}
