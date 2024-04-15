import React, { Component } from 'react';
import { View, ScrollView, Text, FlatList, Alert, ActivityIndicator, TouchableHighlight, AsyncStorage, Platform } from 'react-native';
import { ListItem, Button } from "react-native-elements";
import HeaderTitle from '../navigation/header-title';
import Styles from '../../constants/styles'
import { Entypo } from '@expo/vector-icons';
import _ from 'lodash';
import * as Sentry from 'sentry-expo';
import i18n from 'i18n-js';
import moment from 'moment';
import * as Segment from 'expo-analytics-segment';

export default class HoistsListScreen extends React.Component {
  static navigationOptions = ({ navigation }) => ({
    title: `${navigation.state.params.building.name}`,
    headerTitle: <HeaderTitle title={navigation.state.params.building.name} subTitle={`${navigation.state.params.building.city}, ${navigation.state.params.building.state}`} />,
    headerRight:  <TouchableHighlight underlayColor="transparent" onPress={() => navigation.navigate('Settings')}><Entypo style={{marginRight: 20}} size={20} name='cog' color='#9B9B9B' /></TouchableHighlight>,
    // headerStyle: Styles.headerStyles,
    safeAreaInsets: { top: 75 }
  });


  constructor(props) {
    super(props);
    this.state = {
      building: null,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      error: i18n.t('ERROR_general'),
      is_alert_admin: false,
      is_project_admin: false,
      is_hoist_admin: false
    };
  }

  componentDidMount() {
    Segment.identifyWithTraits(store.getState().auth.user_id.toString(), {
      "email": store.getState().auth.email
    });

    this.props.navigation.addListener(
      'willFocus',
      () => {
        this.fetchData();
      }
    )

    const roles = store.getState().auth.roles;
    if(roles.length){
      let role_flags = {};
      roles.map((role) => {
        if(role.resource_type == 'Building' && role.resource_id == this.props.navigation.state.params.building.id){
          if(role.name == 'alert_admin')
            role_flags.is_alert_admin = true;
          if(role.name == 'project_admin')
            role_flags.is_project_admin = true;
          if(role.name == 'hoist_admin')
            role_flags.is_hoist_admin = true;

          this.setState({...role_flags})
        }
      });
    }
  }

  fetchData() {

    this.setState({error: null});

    fetch(global.API_URI + '/buildings', {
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

          store.dispatch({
            type: 'BUILDINGS_LOADED',
            payload: data
          });

          // Get the hoists for the current building
          let building = _.find(store.getState().buildings, { id: this.props.navigation.state.params.building.id });

          this.setState({
            building: building
          });

        });
      } else{
        Sentry.setUser({
          email: this.state.email
        })
        Sentry.captureException(new Error('500 on the hoist list page.'));
        this.setState({
          error: i18n.t('ERROR_general')
        });
      }
    });
  }

  _onHoistPress(hoist) {
    var is_operator = false;
    var route = 'Passenger';

    AsyncStorage.getItem('Hoist:user_mode').then((user_mode) => {
      if(user_mode == 'Operator')
        route = 'Operator';

      this.props.navigation.navigate(route, {hoist: hoist, building: this.state.building});
    });

  }

  _getListItem (item) {
    return(
      <TouchableHighlight onPress={() => this._onHoistPress(item)}>
        <View style={styles.listItemContainer}>
          { item.paired_hoist_id && item.paired_hoist_id < item.id ? <Entypo style={{position: 'absolute', top: -10, left: 20, zIndex: 10}} color={'orange'} size={20} name="link" /> : null }
          <View style={{flex: 1}}>
            <Text style={styles.listItemTitle}>{item.name}</Text>
            <Text style={styles.listItemOperator}>{item.operator ? `${i18n.t('opeartor_label')}: ` + item.operator : i18n.t('no_opeartor_label') }</Text>
          </View>
          <View style={{flex: 1}}>
            { item.online ?
            <Text style={styles.listItemLocation}>Position: {item.direction ? <Entypo name={`arrow-${item.direction}`} size={16} color={ item.direction == 'up' ? '#159F06' : '#F34C4C'} /> : null} {item.location ? item.location : '--'}</Text>
            :
            <Text style={styles.listItemLocation}>
              <Entypo name='new' size={16} color='#F84F0E' /> Offline
            </Text>
            }
            { this.state.is_hoist_admin || this.state.is_project_admin ?
            <Text style={styles.listItemAvgWaitTime}>{i18n.t('average_wait_time_label')}: {item.avg_wait_time ? item.avg_wait_time : 'N/A'}</Text>
            : null}
          </View>
        </View>
      </TouchableHighlight>
    )
  }

  render() {

    if (this.state.error){
      return (
        <View>
          <Text style={{padding: 30, color: '#444', fontSize: 25, marginTop: 110, textAlign: 'center', marginBottom: 8, fontWeight: "100"}}>{this.state.error}</Text>
          <Button
            style={{flex: 1, marginTop: 20}}
            buttonStyle={{backgroundColor: '#039BE5',paddingTop: 25, paddingBottom: 25}}
            title="Refresh"
            onPress={() => this.fetchData() }
          />
          </View>
      )
    } else{
      if(this.state.building){
        let hoists = _.filter(this.state.building.hoists, { 'personnel_enabled': true });
        return (
          <ScrollView>

            <View>

              <Text style={styles.heading}>Request the Hoist below:</Text>
              {hoists.length > 0 ?
                <View style={{borderTopWidth: 1, borderColor: '#E0E0E0'}}>
                  <FlatList
                    data={
                      _.sortBy(hoists, ['id', 'paired_hoist_id'])
                    }
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => this._getListItem(item) }
                  />
                </View>
              :
                <View style={{padding: 15}}>
                  <Text style={{fontWeight: '300', fontSize: 18}}>No hoists are set up for this project yet.</Text>
                </View>
              }

              { _.filter(this.state.building.hoists, { 'reservations_enabled': true }).length > 0 || this.state.building.resources.length > 0 ?
              <View style={{marginTop: 20}}>
                <Button
                  buttonStyle={{backgroundColor: '#039BE5', paddingVertical: 15, marginHorizontal: 15}}
                  title={i18n.t('BUTTON_schedule_reservation')}
                  onPress={() => this.props.navigation.navigate('AllReservations', {building: this.state.building}) }
                />
              </View>
              : null}

              { this.state.is_alert_admin ?
                <View style={{marginTop: 20}}>
                  <Button
                    buttonStyle={{backgroundColor: '#ff8d00', paddingVertical: 15, marginHorizontal: 15}}
                    title={'Field Blast'}
                    onPress={() => {this.props.navigation.navigate('CommunicationsList', {building: this.state.building});} }
                  />
                </View>
              : null
              }

            </View>

            {this.state.building.alerts.length > 0 ?

              <View>

                <Text style={[styles.heading, {marginBottom: 5}]}>Field Blasts</Text>

                <FlatList
                  data={this.state.building.alerts}
                  keyExtractor={(item, index) => item.id.toString()}
                  renderItem={({item}) => {
                    return (
                      <View style={{padding: 15, marginLeft: 15, marginRight: 15, marginTop: 5,  marginBottom: 5, backgroundColor: '#fffcd6', borderRadius: 5, borderColor: '#ffe7d6', borderWidth: 1}}>
                        <Text style={{fontWeight: '800'}}>{item.body}</Text>
                        <View style={{marginTop: 10}}>
                          <Text style={{textAlign: 'right', fontStyle: 'italic'}}>By {item.creator.full_name} @ {moment(item.created_at).format("MM/DD h:mma")}</Text>
                        </View>
                      </View>
                    )
                  }}
                />

              </View>

            : null}

          </ScrollView>
        );
      }else if (this.state.building && this.state.building.length == 0){
        return(
          <Text style={{padding: 30, color: '#444', fontSize: 25, marginTop: 110, textAlign: 'center', marginBottom: 8, fontWeight: "100"}}>There are no hoists set up for this project yet.</Text>
        );
      }else{
        return (
          <ActivityIndicator
            style={{ height: 80 }}
            size="large"
          />
        )
      }
    } // If Error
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
    fontSize: 16,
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
  heading: {
    marginTop: 20,
    marginBottom: 10,
    marginLeft: 15,
    fontSize: 16,
    fontWeight: '400',
    color: '#666',
    borderBottomWidth: 1,
    borderColor: '#ccc'
  }
}
