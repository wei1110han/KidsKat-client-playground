import React, { Component } from 'react';
import { View, Text, Picker, Modal, TouchableOpacity, Platform, Alert} from 'react-native';
import NetInfo from "@react-native-community/netinfo";
import { NavigationActions } from 'react-navigation'
import * as Segment from 'expo-analytics-segment';
import { Button } from "react-native-elements";
import Swipeable from 'react-native-swipeable';
import _ from 'lodash';
import { Entypo } from '@expo/vector-icons';
import HeaderTitle from '../navigation/header-title\';
import ActionSheet from 'react-native-actionsheet';
import i18n from 'i18n-js';
import { createBottomTabNavigator } from 'react-navigation-tabs';
import moment from 'moment';
import * as Sentry from 'sentry-expo';

let request_pending = false;

export default class PassengerWrapperScreen extends Component {

  static navigationOptions = ({ navigation }) => ({
    title: `${navigation.state.params.hoist.name}`,
    headerTitle: <HeaderTitle title={navigation.state.params.hoist.name} subTitle={`${navigation.state.params.building.city}, ${navigation.state.params.building.state}`} />,
 
    safeAreaInsets: { top: 100 },
    headerLeft:
        (<TouchableOpacity
          style={{height: 75}}
          onPress={() => {
            if (!request_pending) {
              navigation.goBack()
            } else {
              alert(i18n.t('ALERT_cancel_request'));
            }
        }}>
          <View style={{flex: 1, flexDirection: 'row', marginLeft: 10, paddingTop: 20 }}>
            { Platform.OS === 'ios'  ? <View style={{width: 90, flex: 1, flexDirection: 'row'}}><Entypo name="chevron-thin-left" color="#0679FB" size={25} /><Text style={{fontSize: 18, color: '#0679FB', paddingTop: 2}}>{i18n.t('NAVIGATION_BACK_hoists')}</Text></View> : <Entypo name="arrow-long-left" color="#000000" size={30} /> }
          </View>
        </TouchableOpacity>
      )
  });

  constructor(props) {
    super(props);
    this.state = {
      building: props.navigation.state.params.building,
      hoist: props.navigation.state.params.hoist,
      request_pending: false,
      showConnectivityError: false,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token
    };

  }

  componentDidMount(){
    this.mounted = true;
    // Check to make sure they have network connectivity, and alert them if they don't.
    NetInfo.addEventListener(state => {
      console.log(state.isConnected)
      this._handleFirstConnectivityChange(state.isConnected)
    });
  }

  // Fires whenenver connectivity checked.
  _handleFirstConnectivityChange(isConnected) {
    if (isConnected && this.mounted){
      this.setState({showConnectivityError: false});
      console.log('Online');
    }else if(this.mounted){
      this.setState({showConnectivityError: true});
      console.log('Offline');
    }
  }


  _renderConnectivityModal(){
    return (
      <Modal
      animationType="fade"
      transparent
      visible={this.state.showConnectivityError}
      presentationStyle='overFullScreen'
      style={{position: 'absolute', top: 100}}
      onRequestClose={() => {alert("Modal has been closed.")}}
      >
        <View style={{backgroundColor: 'rgba(0, 0, 0, 0.7)', flex: 1}}>
          <View style={{
            marginTop: 120,
            paddingLeft: 15,
            paddingRight: 15

          }}>
            <Text style={{color: '#fff', fontSize: 46, textAlign: 'center'}}>Offline</Text>

            <Text style={{color: '#fff', fontSize: 24, textAlign: 'center'}}>Please connect to the internet.</Text>
          </View>
        </View>
      </Modal>
    );
  }

  render() {


    return(
      <View style={{flex: 1}}>
        <PersonnelScreen
          navigation={this.props.navigation}
          screenProps={ {hoist: this.state.hoist, building: this.state.building, navigation: this.props.navigation} }
        />
        {this._renderConnectivityModal()}
      </View>
    );

  }


}



export class PersonnelScreen extends Component {

  static navigationOptions = {
    // Note: By default the icon is only shown on iOS. Search the showIcon option below.
    tabBarIcon: ({ tintColor }) => (
      <Text style={{color: tintColor, fontSize: 12, fontWeight: '500', width: 100, textAlign: 'center'}}>
        {i18n.t('HEADER_personnel')}
      </Text>
    )
  };

  constructor(props) {
    super(props);
    this.state = {
      building: this.props.screenProps.building,
      hoist: this.props.screenProps.hoist,
      operator: null,
      current_floor: null,
      requested_floor: null,
      created_by_id: store.getState().auth.user_id,
      request_pending: false,
      request_completed: false,
      direction: 'down',
      hoist_request: null,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      currentModalVisible: false,
      requestedModalVisible: false,
      isRequestBtnDisabled: false,
      operator_connected: true,
      wait_time: "00:00",
    };

    this.handleCancelRequestActionSheetPress = this.handleCancelRequestActionSheetPress.bind(this);
    this._showCancelRequestActionSheet = this._showCancelRequestActionSheet.bind(this);

  }

  componentDidMount() {
    this.mounted = true;
    // console.log('check for average wait time');
    // console.log(this.state.hoist);


    Segment.identifyWithTraits(store.getState().auth.user_id.toString(), {
      "email": store.getState().auth.email
    });


    // Check to see if there's an open request.
    fetch(global.API_URI + '/building_hoists/' + this.state.hoist.id + '/get_open_request_for_user', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      if (response.status === 404) {
        // do nothing
      }else{
        response.json().then(data => {
          // console.log(data);
          this.setState({request_pending: true, hoist_request: data});
          if(this.state.hoist_request){
            this.hoistRequestsInterval = setInterval(() => this._refreshHoistRequest(), 5000);
            request_pending = true;
            this._setDirection(data);
            this.waitTimeInterval = setInterval(() => this._updateWaitTime(), 1000);
          }
        });
      }
    });

    this._refreshHoistStatus();
    this.hoistStatusInterval = setInterval(() => this._refreshHoistStatus(), 10000);

  }

  componentWillUnmount() {
    clearInterval(this.hoistRequestsInterval);
    clearInterval(this.hoistStatusInterval);
    clearInterval(this.waitTimeInterval);
    this.mounted = false;
  }

  _refreshHoistStatus(building_hoist_id = this.state.hoist.id) {
    fetch(global.API_URI + '/building_hoists/' + building_hoist_id, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      response.json().then(data => {
        // console.log(data)
        this.setState({
          hoist: data,
          operator_connected: data.operator_connected
        });
      });
    });
  }

  _refreshHoistRequest() { // This is set on an interval to check if the request has been acknowledged or canceled.
    fetch(global.API_URI + '/hoist_requests/' + this.state.hoist_request.id, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      if (response.status === 404) {
        this.setState({request_pending: false, isRequestBtnDisabled: false, hoist_request: '', current_floor: null, requested_floor: null});
        request_pending = false;
        clearInterval(this.hoistRequestsInterval);
        clearInterval(this.waitTimeInterval);
      }else{
        response.json().then(data => {
          // console.log(data);
          this.setState({request_pending: true, hoist_request: data});

          if (data.building_hoist_id != this.state.hoist.id)
            this._refreshHoistStatus(data.building_hoist_id);

          if(data.ended_trip_at){
            this.setState({request_completed: true, isRequestBtnDisabled: false, hoist_request: data});
            request_pending = false;
            clearInterval(this.hoistRequestsInterval);
          }

          if(!data.started_trip_at){
            clearInterval(this.waitTimeInterval);
            this.waitTimeInterval = setInterval(() => this._updateWaitTime(), 1000);
          }

        });
      }
    });
  }

  _checkOperatorPermission(){

    let has_operator_permission = false;

    var roles = store.getState().auth.roles;
    roles.map((role) => {
      if(role.name == 'operator' && role.resource_type === 'Building' && role.resource_id === this.state.building.id){
        has_operator_permission = true;
      }
    });

    if(has_operator_permission)
      this.props.navigation.navigate('Operator', {hoist: this.state.hoist, building: this.state.building});
    else
      Alert.alert(
        "Would you like to request operator permissions?",
        "You will receive an email when the admin responds.",
        [
          {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
          {text: i18n.t('BUTTON_send_request'), onPress: () => {this._sendOperatorPermissionRequest() }},
        ])
  }

  _sendOperatorPermissionRequest(){

    fetch(global.API_URI + '/buildings/' + this.state.building.id + '/request_operator_permission', {
      method: 'POST',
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
      } else if (response.status === 404){
        Alert.alert(
          "Sorry, there isn't an administrator yet.",
          "Ask at the field office to set up an administrator."
        )
      }else if (response.status === 200){

        Alert.alert(
          "Thanks, the administrator has been notified.",
          "You'll receive an email when you've been granted permission."
        )

      } else{

      }
    });
  }

  _setDirection(hoist_request) {

    let current_floor = this.state.building.floors.find(obj => obj.short_code === hoist_request.current_floor);
    let requested_floor = this.state.building.floors.find(obj => obj.short_code === hoist_request.requested_floor);


    if(current_floor.floor_order < requested_floor.floor_order)
      this.setState({direction: 'up'});

  }

  _updateWaitTime() {
    if(_.isEmpty(this.state.hoist_request))
      return false;

    let wait_time = moment.utc(moment().diff(this.state.hoist_request.created_at)).format('mm:ss');
    this.setState({wait_time: wait_time });
    if(this.state.hoist_request.started_trip_at)
      clearInterval(this.waitTimeInterval);
  }

  _sendHoistRequest() {


    // note: Prepare the request first and check for nulls to save a bad http call.

    if (!this.state.current_floor || !this.state.requested_floor){
      alert(i18n.t('ALERT_request_needs_both'));
      return false;
    }else if (this.state.current_floor == this.state.requested_floor){
      alert(i18n.t('ALERT_request_same_floor'));
      return false;
    }


    if(this.state.hoist.id && this.state.current_floor && this.state.requested_floor && this.state.created_by_id){

      if(this.hoistRequestsInterval){
        clearInterval(this.hoistRequestsInterval);
      }

      if(this.waitTimeInterval){
        clearInterval(this.waitTimeInterval);
      }

      hoist_request = {
        building_hoist_id: this.state.hoist.id,
        current_floor: this.state.current_floor,
        requested_floor: this.state.requested_floor,
        created_by_id: this.state.created_by_id
      }

      this._setDirection(hoist_request);
      this.setState({isRequestBtnDisabled: true});

      fetch(global.API_URI + '/hoist_requests/', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token
        },
        body: JSON.stringify({
          hoist_request
        })
      }).then((response) => {
        if (response.status === 422) {
          this.setState({request_pending: false, isRequestBtnDisabled: false});
          Sentry.setUser({
            email: this.state.email
          })
          Sentry.captureException(new Error('401 Unauthorized'));
        }if (response.status === 401) {
          this.setState({request_pending: false, isRequestBtnDisabled: false});
          Sentry.setUser({
            email: this.state.email
          })
          Sentry.captureException(new Error('401 Unauthorized. Double check that push notifications are up.'));
        }else{
          response.json().then(data => {
            // console.log(data);
            this.setState({hoist_request: data});
            if(this.state.hoist_request){
              this.hoistRequestsInterval = setInterval(() => this._refreshHoistRequest(), 5000);
              request_pending = true;
              this.setState({request_pending: true});
              this.waitTimeInterval = setInterval(() => this._updateWaitTime(), 1000);
            }
          });
        }
      });

    }else{
      console.log('The request was malformed.');
    }


  }


  _cancelHoistRequest() {

    fetch(global.API_URI + '/hoist_requests/' + this.state.hoist_request.id, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      if(this.mounted){
        this.setState({request_pending: false, hoist_request: '', current_floor: null, requested_floor: null, isRequestBtnDisabled: false});
        clearInterval(this.hoistRequestsInterval);
        clearInterval(this.waitTimeInterval);
        request_pending = false;

        // Go back to hoists list screen.
        const backAction = NavigationActions.back();
        this.props.screenProps.navigation.dispatch(backAction);
      }
    });

  }

  _cancelHoistRequestBtn() {

    const rightContent = (<View
                          style={{
                            flex: 1, backgroundColor: '#D01600', alignItems: 'flex-start',
                            justifyContent: 'flex-start', paddingLeft: 20, paddingTop: 15, paddingBottom: 15
                          }}>
                            <Text style={{color: '#fff'}}>{i18n.t('TEXT_cancel')}</Text>
                          </View>);

    return (
      <Swipeable style={{
        backgroundColor: '#bababa',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#8b8b8b',
        marginTop: 0,
        marginBottom: 0
      }} rightContent={rightContent} onRightActionRelease={ () => this._showCancelRequestActionSheet() }>
        <Text style={{fontSize: 14, textAlign: 'center', color: '#fff', paddingTop: 15, paddingBottom: 15}}>{i18n.t('BUTTON_passenger_cancel_request')}</Text>
      </Swipeable>
    );
  }

  _showCancelRequestActionSheet() {
    if (this.cancelRequestActionSheet)
      this.cancelRequestActionSheet.show();
  }

  handleCancelRequestActionSheetPress(i) {
    if(i != 0){
      this._cancelHoistRequest();
    }
  }

  _getHoistStatusBar(hoist){

    return (
      <View style={styles.listItemContainer}>
        <View style={{flex: 1}}>
          <Text style={styles.listItemTitle}>{hoist.name}</Text>
          <Text style={styles.listItemOperator}>{hoist.operator ? `${i18n.t('opeartor_label')}: ` + hoist.operator : i18n.t('no_opeartor_label')}</Text>
        </View>
        <View style={{flex: 1}}>
          { hoist.online ?
          <Text style={styles.listItemLocation}>
            Position:{'\u00A0'}
            {hoist.direction == 'up' ? <Entypo name='arrow-up' size={16} color='#159F06' /> : null}
            {hoist.direction == 'down' ? <Entypo name='arrow-down' size={16} color='#F34C4C' /> : null}
            {hoist.location ? hoist.location : '--'}
          </Text>
          :
          <Text style={styles.listItemLocation}>
            <Entypo name='new' size={16} color='#F84F0E' /> Offline
          </Text>
          }
        </View>
      </View>
    );
  }

  _getCurrentFloorPicker(floors){

    let current_floors_list = floors.slice();

    if (Platform.OS === 'android'){
      current_floors_list.unshift(<Picker.Item key={0}  label='Current Floor' value={null} />);
    }

    return (
      <Picker
        selectedValue={this.state.current_floor || 0}
        onValueChange={(itemValue, itemIndex) => this.setState({current_floor: itemValue})}>
        {current_floors_list}
      </Picker>
    );
  }

  _getRequestedFloorPicker(floors){

    let requested_floors_list = floors.slice();

    if (Platform.OS === 'android'){
      requested_floors_list.unshift(<Picker.Item key={0}  label='Requested Floor' value={null} />);
    }

    return (
      <Picker
        selectedValue={this.state.requested_floor || 1}
        onValueChange={(itemValue, itemIndex) => this.setState({requested_floor: itemValue})}>
        {requested_floors_list}
      </Picker>
    );
  }


  render() {

    if(!this.state.request_pending){

      const floors = [];
      this.state.building.floors.map((floor) => {
        floors.push(<Picker.Item key={floor.id}  label={`${floor.name}`} value={floor.short_code} />);
      });

      return (
        <View style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: '#fff'
        }}>


          {!this.state.operator_connected ?
            <View style={{ backgroundColor: '#fbca04', paddingTop: 10, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: 'orange', borderTopWidth: 1, borderTopColor: 'orange'}}>
              <Text style={{textAlign: 'center'}}>Warning: the operator is having connectivity issues.</Text>
            </View>
          : null}


          <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text style={{paddingTop: 20, paddingLeft: 20, fontSize: 24, fontWeight: "300"}}>{i18n.t('TITLE_request_hoist')}</Text>

            <TouchableOpacity
              style={{paddingTop: 18, paddingBottom: 10, paddingRight: 20}}
              onPress={() => this._checkOperatorPermission() }
            >
              <Text style={{color: '#555', fontWeight: '500', fontSize: 15, borderWidth: 1, borderColor: '#555', paddingHorizontal: 8, paddingVertical: 6}}>View as Operator</Text>
            </TouchableOpacity>
          </View>

          <View style={{flex: 2, height: 40}}>
            <View style={{width: 13, height: 13, borderRadius: 13, backgroundColor: '#0AB944', position: 'absolute', top: 20, left: 40}}></View>
            <View style={{width: 13, height: 13, backgroundColor: '#F34C4C', position: 'absolute', top: 69, left: 40}}></View>
            <View style={{width: 1, height: 37, backgroundColor: '#979797', position: 'absolute', top: 33, left: 46}}></View>

            <View style={{borderBottomWidth: 1, borderTopWidth: 1, borderColor:'#cecece'}}>
              {Platform.OS === 'ios' ?
                <TouchableOpacity style={{paddingTop: 10, paddingBottom: 10, paddingLeft: 85, paddingRight: 20}} onPress={() => this.setState({currentModalVisible: true, current_floor: this.state.current_floor || this.state.building.floors[0].short_code})}>
                  <Text style={{color: '#777', fontWeight: '300', fontSize: 24}}>{this.state.current_floor ? this.state.current_floor : i18n.t('PLACEHOLDER_current_floor')}</Text>
                </TouchableOpacity>
                :
                <View style={{paddingLeft: 85}}>{this._getCurrentFloorPicker(floors)}</View>
              }
            </View>

            <View style={{borderBottomWidth: 1, borderColor:'#cecece', marginBottom: 20}}>
              {Platform.OS === 'ios' ?
                <TouchableOpacity style={{paddingTop: 10, paddingBottom: 10, paddingLeft: 85, paddingRight: 20}} onPress={() => this.setState({requestedModalVisible: true, requested_floor: this.state.requested_floor || this.state.building.floors[0].short_code})}>
                  <Text style={{color: '#777', fontWeight: '300', fontSize: 24}}>{this.state.requested_floor ? this.state.requested_floor : i18n.t('PLACEHOLDER_requested_floor')}</Text>
                </TouchableOpacity>
                :
                <View style={{paddingLeft: 85}}>{this._getRequestedFloorPicker(floors)}</View>
              }
            </View>

            <Button
              disabled={this.state.isRequestBtnDisabled}
              raised
              containerStyle={{marginHorizontal: 15}}
              buttonStyle={{backgroundColor: '#039BE5'}}
              title={i18n.t('BUTTON_send_request')}
              onPress={() =>
                {

                  if(!this.state.hoist.online){
                    Alert.alert(
                      i18n.t('ALERT_TITLE_passenger_offline'),
                      i18n.t('ALERT_BODY_passenger_offline'),
                      [
                        {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
                        {text: i18n.t('BUTTON_send_request'), onPress: () => {this._sendHoistRequest() }},
                      ]
                    )
                  }else{
                    this._sendHoistRequest();
                  }

                }
              } />

          </View>

          <View style={{flex: 1}}>
            {this._getHoistStatusBar(this.state.hoist)}
            {this.state.hoist.paired_hoist ? this._getHoistStatusBar(this.state.hoist.paired_hoist) : null}
          </View>

          <Modal
          animationType="slide"
          transparent
          visible={this.state.currentModalVisible}
          onRequestClose={() => {alert("Modal has been closed.")}}
          >
            <TouchableOpacity style={{flex: 2}} onPress={() => this.setState({currentModalVisible: false})}></TouchableOpacity>
            <View style={{backgroundColor: '#ccc', flex: 1}}>
              <View style={{backgroundColor: '#ddd', borderTopWidth: 1, borderColor: '#aaa'}}>
                <Button buttonStyle={{backgroundColor: 'transparent'}} titleStyle={{color: '#2b7fad'}} title='Select' onPress={() => this.setState({currentModalVisible: false, requestedModalVisible: true, requested_floor: this.state.requested_floor || this.state.building.floors[0].short_code})} />
              </View>
              {this._getCurrentFloorPicker(floors)}
            </View>
          </Modal>

          <Modal
          animationType="slide"
          transparent
          visible={this.state.requestedModalVisible}
          onRequestClose={() => {alert("Modal has been closed.")}}
          >
            <TouchableOpacity style={{flex: 2}} onPress={() => this.setState({requestedModalVisible: false})}></TouchableOpacity>
            <View style={{backgroundColor: '#ccc', flex: 1}}>
              <View style={{backgroundColor: '#ddd', borderTopWidth: 1, borderColor: '#aaa'}}>
                <Button buttonStyle={{backgroundColor: 'transparent'}} titleStyle={{color: '#2b7fad'}} title='Select' onPress={() => this.setState({requestedModalVisible: false})} />
              </View>
              {this._getRequestedFloorPicker(floors)}
            </View>
          </Modal>

        </View>

      );
    }else if (this.state.request_completed) {
      return(
        <View style={{backgroundColor: '#fff', flex: 1, flexDirection: 'column', alignItems: 'center'}}>
          <Text style={{marginTop: 50, marginBottom: 30, marginLeft: 10, marginRight: 10, textAlign:'center', fontWeight: '700', fontSize: 20}}> {i18n.t('TITLE_passenger_request_completed') + " " + this.state.hoist_request.requested_floor + "."}</Text>
          <Entypo size={150} color='#15A126' name='flag' style={{marginBottom: 40}} />
          <Button raised buttonStyle={{backgroundColor: '#039BE5', borderRadius: 3}} title={i18n.t('BUTTON_make_another_request')}
            onPress={() => {
              this.setState({request_completed: false, request_pending: false, current_floor: null, requested_floor:null, hoist_request: null});
              // Go back to hoists list screen.
              const backAction = NavigationActions.back();
              this.props.screenProps.navigation.dispatch(backAction);}
            }
          />
        </View>
      )
    }else{

      return(
        <View style={{flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: '#fff'
        }}>

          {!this.state.hoist.operator_connected ?
            <View style={{ backgroundColor: '#fbca04', paddingTop: 10, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: 'orange', borderTopWidth: 1, borderTopColor: 'orange'}}>
              <Text style={{textAlign: 'center'}}>Warning: the operator is having connectivity issues.</Text>
            </View>
          : null}

          <View style={{flex: 1}}>
            <Text style={{paddingTop: 20, paddingLeft: 20, fontSize: 24, fontWeight: "700", color: '#009338'}}>{ this.state.hoist_request.started_trip_at ? i18n.t('TITLE_on_trip') : i18n.t('TITLE_request_received') }</Text>
          </View>

          <View style={{flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop: 15,
            marginBottom: 15,
            borderTopWidth: 1, borderColor: '#979797'
          }}>
            <View style={{flex: 1, paddingTop: 5}}>
              <Text style={{fontSize: 20, fontWeight: '200', textAlign: 'center', color: '#444'}}>{i18n.t('PLACEHOLDER_current_floor')}</Text>
              <Text style={{fontSize: 40, fontWeight: '700', textAlign: 'center', color: '#444'}}>{this.state.hoist_request.current_floor}</Text>
            </View>

            <View style={{flex: 1, paddingTop: 5}}>
              <Text style={{fontSize: 20, fontWeight: '200', textAlign: 'center', color: '#444'}}>{i18n.currentLocale().substring(0,2) == 'es' ? 'Ir a' : 'Going ' + this.state.direction + ' to' }</Text>
              <Text style={{fontSize: 40, fontWeight: '700', textAlign: 'center', color: '#444'}}>{this.state.hoist_request.requested_floor}</Text>
            </View>

          </View>

          <View style={{flex: 2, flexDirection: 'row', justifyContent: 'flex-start', paddingHorizontal: 20, paddingTop: 15, borderTopWidth: 1, borderColor: '#979797'}}>
            <View style={{flex: 3}}>
              <Text style={{fontSize: 14, fontWeight: '300', textAlign: 'center'}}>Wait Time</Text>
              <Text style={{paddingTop: 0, fontSize: 16, fontWeight: '600', textAlign: 'center'}}>{this.state.wait_time}</Text>
            </View>

            <View style={{flex: 10}}>
              <Button
                raised
                title={'Cancel Request'}
                containerStyle={{marginHorizontal: 5}}
                buttonStyle={{backgroundColor: '#d93025'}}
                titleStyle={{color: '#fff'}}
                onPress={() => this._showCancelRequestActionSheet()} />
            </View>
          </View>



          <View style={{flex: 2}}>
            {this._getHoistStatusBar(this.state.hoist)}
            {this.state.hoist.paired_hoist ? this._getHoistStatusBar(this.state.hoist.paired_hoist) : null}
          </View>

          <ActionSheet
            ref={o => this.cancelRequestActionSheet = o}
            title={i18n.t('ACTIONSHEET_TITLE_passenger_cancel_request')}
            options={[i18n.t('ACTIONSHEET_OPTION_go_back'), i18n.t('ACTIONSHEET_OPTION_cancel_request')]}
            cancelButtonIndex={0}
            onPress={this.handleCancelRequestActionSheetPress}
          />

        </View>
      );
    }
  }

}

const styles = {
  listItemContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 15,
    marginBottom: 5,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E0E0E0',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  listItemTitle: {
    fontSize: 16
  },
  listItemOperator: {
    fontSize: 13,
    color: '#757575'
  },
  listItemLocation: {
    fontSize: 16,
    textAlign: 'right',
    marginRight: 15
  },
  listItemAvgWaitTime: {
    fontSize: 13,
    color: '#757575',
    textAlign: 'right',
    marginRight: 15
  },
  pickerItem: {
    marginLeft: Platform.OS == 'iOS' ? 0 : 30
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

//////////

const PassengerNavigator = createBottomTabNavigator({
  Personnel: {
    screen: PersonnelScreen
  }
},{
  tabBarPosition: 'top',
  swipeEnabled: false,
  lazy: true,
  tabBarOptions: {
    showLabel: false,
    showIcon: true,
    style: {
      backgroundColor: '#F6F6F6',
    },
    iconStyle: {
      width: 150
    },
    activeTintColor: '#000',
    inactiveTintColor: '#aaa',
  }
});

PassengerWrapperScreen.router = PassengerNavigator.router;
