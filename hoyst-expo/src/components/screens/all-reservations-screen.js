import React, { Component } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, Alert, Platform, ActivityIndicator } from 'react-native';
import { createAppContainer } from 'react-navigation';
import { createMaterialTopTabNavigator } from 'react-navigation-tabs';
import HeaderTitle from '../navigation/header-title';
import _ from 'lodash';
import { Entypo } from '@expo/vector-icons';
import ReservationAgenda from '../reservation-agenda';
import ReservationForm from '../reservation-form';
import ActionButton from 'react-native-action-button';
import i18n from 'i18n-js';
import moment from 'moment';
import 'moment-timezone';

export default class AllReservationsScreen extends Component {

  static navigationOptions = ({ navigation }) => {
    // Note: By default the icon is only shown on iOS. Search the showIcon option below.
    return {
      headerTitle: () => {
        if(navigation.state.params.building){
          return(
            <HeaderTitle title={i18n.t('HEADER_reservations')} subTitle={navigation.state.params.building.name} />
          );
        }
      },
      headerLeft:
          (<TouchableOpacity
            onPress={() => { navigation.goBack(); }}>
            <View style={{flex: 1, flexDirection: 'row', marginLeft: 10, paddingTop: 10 }}>
              { Platform.OS === 'ios'  ? <View style={{width: 90, flex: 1, flexDirection: 'row'}}><Entypo name="chevron-thin-left" color="#0679FB" size={25} /><Text style={{fontSize: 18, color: '#0679FB', paddingTop: 2}}>{i18n.t('NAVIGATION_BACK_general')}</Text></View> : <Entypo name="arrow-long-left" color="#000000" size={30} /> }
            </View>
          </TouchableOpacity>
        ),
      headerStyle: {
        backgroundColor: '#fff'
      },
      safeAreaInsets: { top: 30 }
    }
  };

  constructor(props) {
    super(props);

    this.reservation_date = null;

    this.state = {
      building: props.navigation.state.params.building,
      building_resource: null,
      resource_type: null,
      showReservationForm: false,
      active_reservation: null,
      is_hoist_admin: false,
      has_reservation_permissions: false,
      reservation_date: this.reservation_date,
      reservation_enabled_resources: [],
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      reservations: null,
    };
  }

  componentWillMount(){

    const roles = store.getState().auth.roles
    roles.map((role) => {
      if(role.name == 'hoist_admin' && role.resource_type == 'Building' && role.resource_id == this.state.building.id){
        this.setState({is_hoist_admin: true});
      }

      if((role.name == 'hoist_admin' || role.name == 'passenger_reservation') && role.resource_type == 'Building' && role.resource_id == this.props.navigation.state.params.building.id){
        this.setState({has_reservation_permissions: true});
      }
    });

    this._fetchReservations();

  }

  componentDidMount(){

    /// Figure out which hoists and resources can accept reservations.
    // First, only include hoists that have reservations enabled.
    let reservation_enabled_hoists = _.filter(this.state.building.hoists, {'reservations_enabled': true});

    // Add the 'resource_type' so we know which resource type to fetch the appropriate reservations later.
    let hoists = _.map(reservation_enabled_hoists, (hoist) =>{
      hoist.resource_type = 'BuildingHoist';
      return hoist;
    });

    let building_resources = _.map(this.state.building.resources, (resource) =>{
      resource.resource_type = 'BuildingResource';
      return resource;
    });
    // Combine these two lists into one.
    let resources = _.concat(hoists, building_resources);
    this.setState({reservation_enabled_resources: resources});
  }

  tabs() {
    // First, only include hoists that have reservations enabled.
    let reservation_enabled_hoists = _.filter(this.state.building.hoists, {'reservations_enabled': true});

    // Add the 'resource_type' so we know which resource type to fetch the appropriate reservations later.
    let hoists = _.map(reservation_enabled_hoists, (hoist) =>{
      hoist.resource_type = 'BuildingHoist';
      return hoist;
    });

    let building_resources = _.map(this.state.building.resources, (resource) =>{
      resource.resource_type = 'BuildingResource';
      return resource;
    });
    // Combine these two lists into one.
    let resources = _.concat(hoists, building_resources);
    resources.unshift({name: 'All Areas', id: this.state.building.id, resource_type: 'Building'});

    return resources.reduce((routes, resource) => {
      routes[resource.name] = this.tab(resource);
      return routes;
    }, {});
  }

  tab(resource) {
    const screen = this.getTabForResource(resource);

    return {
        screen: screen,
        navigationOptions: {
          title: resource.name,
          tabBarIcon: ({ tintColor }) => (
            <Text style={{color: tintColor, fontSize: 12, fontWeight: '500', textAlign: 'center'}}>
              {resource.name}
            </Text>
          ),
        }
    }
  }

  _showReservationForm(active_reservation = null, building_resource){
    // Look the building resource up from a list of what's available.
    let active_building_resource = {};
    if (building_resource.resource_type == 'Building') // Need to check this so we can set the resource to the a default when you're coming from the all reservations tab.
      active_building_resource = this.state.reservation_enabled_resources[0];
    else
      active_building_resource = _.find(this.state.reservation_enabled_resources, {'resource_type': building_resource.resource_type, 'id': building_resource.id});

    this.setState({ showReservationForm: true, active_reservation: active_reservation, building_resource: active_building_resource, resource_type: active_building_resource.resource_type });
  }

  _showReservationAgenda(){
    this._fetchReservations();
    this.setState({ showReservationForm: false });
  }

  _setNewReservationDate(reservation_date){
    this.reservation_date = moment(reservation_date.dateString);
  }

  _fetchReservations(){
    this.setState({reservations: null}); // Clear out the reservations so the user knows the screen is loading.
    fetch(global.API_URI + '/buildings/' + this.state.building.id + '/reservations?days_behind=10&days_ahead=360', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      if (response.status === 404) {
        this.setState({reservations: []})
      }else{
        response.json().then((reservations) => {
          this.setState({reservations: reservations})
        });
      }
      this.forceUpdate(); // Without this, the agenda doesn't refresh with the new list of reservations.
    });
  }

  _sendReservationPermissionRequest(){
    // console.log('Send reservation permission request.');

    fetch(global.API_URI + '/buildings/' + this.state.building.id + '/request_reservation_permission', {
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

          i18n.t('ALERT_TITLE_reservation_permission_sorry'),
          i18n.t('ALERT_BODY_reservation_permission_sorry')
        )
      }else if (response.status === 200){

        Alert.alert(
          i18n.t('ALERT_TITLE_reservation_permission_thanks'),
          i18n.t('ALERT_BODY_reservation_permission_thanks')
        )

      } else{

      }
    });
  }


  getTabForResource (resource){
    let reservations = this.state.reservations;
    if (resource.resource_type != "Building")
      reservations = _.filter(reservations, {"resource_type": resource.resource_type, "resource_id": resource.id});
    return () => (
      <View style={{flex: 1}}>
        <ReservationAgenda reservations={reservations} building_resource={resource} resource_type={resource.resource_type} is_hoist_admin={this.state.is_hoist_admin} _showReservationForm={this._showReservationForm.bind(this)} _setNewReservationDate={this._setNewReservationDate.bind(this)} />
        <ActionButton buttonColor="rgba(231,76,60,1)" onPress={() => {
            if(this.state.has_reservation_permissions || this.state.is_hoist_admin)
              this._showReservationForm(null, resource);
            else{
              Alert.alert(
                i18n.t('ALERT_TITLE_reservation_permission'),
                i18n.t('ALERT_BODY_reservation_permission'),
                [
                  {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
                  {text: i18n.t('BUTTON_send_request'), onPress: () => {this._sendReservationPermissionRequest() }},
                ]
              )
            }
          }
        }>
        </ActionButton>
      </View>
    );
  }

  render() {

    if (this.state.showReservationForm){
      return (
        <Modal
          animationType="slide"
          transparent={false}
          visible
          onRequestClose={() => {
            alert('Modal has been closed.');
          }}>
          <ScrollView style={{flex: 1, backgroundColor: '#fff'}}>
            <View style={{paddingTop: 50, paddingBottom: 20, paddingLeft: 15, paddingRight: 15, backgroundColor: 'rgba(231,76,60,1)'}}>
              <TouchableOpacity
              onPress={() => this._showReservationAgenda() } >
                <View><Entypo name="cross" color="#fff" size={25} /></View>
              </TouchableOpacity>
            </View>
            <ReservationForm screenProps = {{building: this.state.building, building_resource: this.state.building_resource, resource_type: this.state.resource_type, active_reservation: this.state.active_reservation, reservation_date: this.reservation_date}} _showReservationAgenda={this._showReservationAgenda.bind(this)} />
          </ScrollView>
        </Modal>
      );
    }else{
      if(typeof this.state.reservations === 'object'){
        const Tabs = createMaterialTopTabNavigator(this.tabs(), {
            swipeEnabled: true,
            tabBarPosition: 'bottom',
            tabBarOptions: {
              scrollEnabled: true,
              showLabel: true,
              style:{backgroundColor: '#dee8ed'},
              // activeBackgroundColor: '#00adf5',
              activeTintColor: '#00adf5',
              inactiveTintColor: '#555',
              indicatorStyle: {backgroundColor: '#00adf5'}
            }
        });

        const TabContainer = createAppContainer(Tabs);

        return (<TabContainer />);
      }else{
        return (<ActivityIndicator style={{ height: 80,
                                            marginTop: 50,
                                            flex: 1,
                                            justifyContent: 'center',
                                            alignItems: 'center'}} size="large" />);
      }
    }

  }

}
