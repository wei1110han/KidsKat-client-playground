import React, { Component } from 'react';
import {
  View,
  Text,
  SectionList,
  FlatList,
  Modal,
  ActivityIndicator,
  TouchableHighlight,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  Image,
  Alert,
  Platform,
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import * as Notifications from 'expo-notifications';
import * as Segment from 'expo-analytics-segment';
import { Button } from 'react-native-elements';
import Swipeable from 'react-native-swipeable';
import { Entypo } from '@expo/vector-icons';
import _ from 'lodash';
import HeaderTitle from '../navigation/header-title';
import { SegmentedControls } from 'react-native-radio-buttons';
import ActionSheet from 'react-native-actionsheet';
import { createAppContainer } from 'react-navigation';
import { createBottomTabNavigator } from 'react-navigation-tabs';
import OperatorButtonGrid from '../operator-button-grid';
import i18n from 'i18n-js';
import ReservationAgenda from '../reservation-agenda';
import * as Sentry from 'sentry-expo';
import moment from 'moment';
import DateTimePicker from 'react-native-modal-datetime-picker';
import { Appearance } from 'react-native-appearance';

import onTripIcon from '../../../assets/icons/on-trip-icon.png';


export class OperatorGridScreen extends Component {
  static navigationOptions = {
    // Note: By default the icon is only shown on iOS. Search the showIcon option below.
    tabBarIcon: ({ tintColor }) => (
      <Entypo name="grid" size={30} color={tintColor} />
    ),
    safeAreaInsets: { top: 75 },
  };

  constructor(props) {
    super(props);
    this.state = {
      hoist: this.props.screenProps.hoist,
      building: this.props.screenProps.building,
      hoist_requests: '',
      user_id: store.getState().auth.user_id,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      show_next_stop: this.props.screenProps.show_next_stop || false,
    };
  }

  componentDidMount() {
    this.mounted = true;
    this._refreshHoistRequests(); // Do this onece to start it off.
    this.hoistRequestsInterval = setInterval(
      () => this._refreshHoistRequests(),
      5000,
    );
  }

  componentWillReceiveProps(nextProps) {
    this.setState({
      hoist: nextProps.screenProps.hoist,
      show_next_stop: nextProps.screenProps.show_next_stop,
    }); // Need to pass the hoist object down to the grid so it's up to date.
  }

  componentWillUnmount() {
    this.mounted = false;
    clearInterval(this.hoistRequestsInterval);
  }

  _refreshHoistRequests() {
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/get_requests',
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
      },
    )
      .then(response => {
        response.json().then(data => {
          // console.log(data);
          if (this.mounted) {
            this.setState({
              hoist_requests: data,
            });
          }
        });
      })
      .catch(error => {
        console.log(
          'There has been a problem with getting the hoist requests: ' +
            error.message,
        );
      });
  }

  _getHoistRequestsList() {
    if (this.state.hoist_requests.length < 1) {
      if (this.state.hoist.online) {
        return (
          <Text
            style={{
              padding: 30,
              fontSize: 18,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {i18n.t('TEXT_no_requests')}
          </Text>
        );
      } else {
        return (
          <Text
            style={{
              padding: 30,
              fontSize: 18,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {i18n.t('TEXT_no_requests_offline')}
          </Text>
        );
      }
    } else {
      return (
        <OperatorButtonGrid
          data={this.state.hoist_requests}
          building={this.state.building}
          hoist={this.state.hoist}
          show_next_stop={this.state.show_next_stop}
        />
      );
    }
  }

  render() {
    return <ScrollView>{this._getHoistRequestsList()}</ScrollView>;
  }
}

export class OperatorListScreen extends Component {
  static navigationOptions = {
    // Note: By default the icon is only shown on iOS. Search the showIcon option below.
    tabBarIcon: ({ tintColor }) => (
      <Entypo name="list" size={30} color={tintColor} />
    ),
  };

  constructor(props) {
    super(props);
    this.state = {
      hoist: this.props.screenProps.hoist,
      building: this.props.screenProps.building,
      hoist_requests: '',
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
    };
  }

  componentDidMount() {
    this.mounted = true;
    this._refreshHoistRequests(); // Do this onece to start it off.
    this.hoistRequestsInterval = setInterval(
      () => this._refreshHoistRequests(),
      5000,
    );
  }

  componentWillReceiveProps(nextProps) {
    this.setState({ hoist: nextProps.screenProps.hoist }); // Need to set the hoist object when it's status changes so it's up to date.
  }

  componentWillUnmount() {
    this.mounted = false;
    clearInterval(this.hoistRequestsInterval);
  }

  _refreshHoistRequests() {
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/get_requests',
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
      },
    )
      .then(response => {
        response.json().then(data => {
          // console.log(data);
          if (this.mounted) {
            this.setState({
              hoist_requests: data,
            });
          }
        });
      })
      .catch(error => {
        console.log(
          'There has been a problem with getting the hoist requests: ' +
            error.message,
        );
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(
          new Error(
            "There was a problem refreshing operator's hoist requests.",
          ),
        );
      });
  }

  _handleDeleteHoistRequest(hoist_requests) {
    if (hoist_requests.length > 1) {
      hoist_requests.forEach(function (hoist_request) {
        this._deleteHoistRequest(hoist_request);
      }, this);
    } else {
      this._deleteHoistRequest(hoist_requests);
    }
  }

  _deleteHoistRequest(hoist_request) {
    // console.log('Canceled request.')
    // console.log(hoist_request);

    fetch(global.API_URI + '/hoist_requests/' + hoist_request.id, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token,
      },
    })
      .then(response => {})
      .catch(error => {
        console.log('Hoist request COULD NOT be deleted: ' + error.message);
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(new Error('500 when trying to cancel trip.'));
      });
  }

  _handleStartTrip(hoist_requests) {
    if (hoist_requests.length > 1) {
      hoist_requests.forEach(function (hoist_request) {
        this._startTrip(hoist_request);
      }, this);
    } else {
      this._startTrip(hoist_requests);
    }
  }

  _startTrip(hoist_request) {
    console.log('Start Trip.');
    hoist_request.started_trip_at = new Date();
    // console.log(hoist_request);

    fetch(global.API_URI + '/hoist_requests/' + hoist_request.id, {
      method: 'PATCH',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token,
      },
      body: JSON.stringify({
        hoist_request: {
          started_trip_at: hoist_request.started_trip_at,
          acknowledged_by_id: store.getState().auth.user_id,
          building_hoist_id: this.state.hoist.id,
        },
      }),
    })
      .then(response => {})
      .catch(error => {
        console.log('Hoist request COULD NOT be started: ' + error.message);
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(new Error('500 when trying to start trip.'));
      });
  }

  _handleCompleteTrip(hoist_requests) {
    if (hoist_requests.length > 1) {
      hoist_requests.forEach(function (hoist_request) {
        this._completeTrip(hoist_request);
      }, this);
    } else {
      this._completeTrip(hoist_requests);
    }
  }

  _completeTrip(hoist_request) {
    console.log('Complete Trip.');
    hoist_request.ended_trip_at = new Date();
    // console.log(hoist_request);

    fetch(global.API_URI + '/hoist_requests/' + hoist_request.id, {
      method: 'PATCH',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token,
      },
      body: JSON.stringify({
        hoist_request: {
          ended_trip_at: hoist_request.ended_trip_at,
        },
      }),
    })
      .then(response => {})
      .catch(error => {
        console.log('Hoist request COULD NOT be completed: ' + error.message);
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(new Error('500 when trying to complete trip.'));
      });
  }

  _getLeftButtons(item) {
    if (this.state.hoist.online) {
      return [
        <TouchableHighlight
          onPress={() => this._handleDeleteHoistRequest(item)}
          style={{
            backgroundColor: 'red',
            height: 56,
            paddingTop: 20,
            paddingRight: 10,
            marginRight: 20,
          }}>
          <Text style={{ fontSize: 15, textAlign: 'right', color: '#fff' }}>
            {i18n.t('TEXT_delete')}
          </Text>
        </TouchableHighlight>,
      ];
    } else {
      return [<Text></Text>];
    }
  }

  _getRightButtons(item) {
    if (this.state.hoist.online) {
      if (
        item.started_trip_at ||
        (item instanceof Array && item[0].started_trip_at)
      ) {
        return [
          <TouchableHighlight
            onPress={() => this._handleCompleteTrip(item)}
            style={[{ backgroundColor: '#aaa' }, styles.swipeableBtn]}>
            <Text style={{ fontSize: 15 }}>{i18n.t('TEXT_drop_off')}</Text>
          </TouchableHighlight>,
        ];
      } else {
        return [
          <TouchableHighlight
            onPress={() => this._handleStartTrip(item)}
            style={[{ backgroundColor: '#227B2D' }, styles.swipeableBtn]}>
            <Text style={{ fontSize: 15, color: '#fff' }}>
              {i18n.t('TEXT_pick_up')}
            </Text>
          </TouchableHighlight>,
        ];
      }
    } else {
      return [<Text></Text>];
    }
  }

  _getListItem(item) {
    let leftButtons = this._getLeftButtons(item);
    let rightButtons = this._getRightButtons(item);

    let matching_hoist_requests = _.filter(
      this.state.hoist_requests,
      function (o) {
        if (
          !o.started_trip_at &&
          o.current_floor === item.current_floor &&
          o.direction === item.direction
        ) {
          return true;
        }
      },
    );

    if (item.started_trip_at) {
      matching_hoist_requests = _.filter(
        this.state.hoist_requests,
        function (o) {
          if (o.started_trip_at && o.requested_floor === item.requested_floor) {
            return true;
          }
        },
      );
    }

    // See if there are any VIP requests.
    let vip_mode = false;
    let vip_requests = _.filter(this.state.hoist_requests, { is_vip: true });
    if (vip_requests.length > 0) vip_mode = true;

    console.log('vip mode');
    console.log(vip_mode);

    if (
      matching_hoist_requests.length > 1 &&
      !_.isEqual(item, matching_hoist_requests[0])
    ) {
      return false;
    } else if (
      matching_hoist_requests.length > 1 &&
      _.isEqual(item, matching_hoist_requests[0])
    ) {
      let is_vip = false;
      if (_.filter(matching_hoist_requests, { is_vip: true }).length > 0)
        is_vip = true;

      return (
        <View>
          <Swipeable
            onRef={ref => (this.swipeable = ref)}
            style={[
              styles.swipeableItem,
              (!this.state.hoist.online ||
                (vip_mode && !is_vip && !item.started_trip_at)) && {
                opacity: 0.3,
              },
            ]}
            leftButtons={this._getLeftButtons(matching_hoist_requests)}
            rightButtons={this._getRightButtons(matching_hoist_requests)}
            rightButtonWidth={80}>
            <TouchableHighlight
              underlayColor={'#eee'}
              style={{ paddingLeft: 15 }}
              onPress={() => {
                if (!this.state.showChildren) {
                  this.setState({ showChildren: item.current_floor });
                } else {
                  this.setState({ showChildren: false });
                }
              }}>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  paddingTop: 12,
                  paddingBottom: 12,
                }}>
                {this.state.showChildren === item.current_floor ? (
                  <Entypo name="chevron-down" size={28} color="#444" />
                ) : (
                  <Entypo name="chevron-right" size={28} color="#444" />
                )}
                {item.started_trip_at ? (
                  <Image
                    source={onTripIcon}
                    fadeDuration={0}
                    style={{ width: 35, height: 28, marginLeft: -4 }}
                  />
                ) : null}
                {item.direction == 'up' && !item.started_trip_at ? (
                  <Entypo
                    name="arrow-with-circle-up"
                    size={28}
                    color="#227B2D"
                  />
                ) : null}
                {item.direction == 'down' && !item.started_trip_at ? (
                  <Entypo
                    name="arrow-with-circle-down"
                    size={28}
                    color="#ED462F"
                  />
                ) : null}
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: '300',
                    textAlign: 'left',
                    color: '#000',
                    paddingLeft: 10,
                  }}>
                  {matching_hoist_requests.length} {i18n.t('TEXT_passengers')}
                </Text>
                {is_vip ? (
                  <Text
                    style={{
                      color: '#F41D1D',
                      fontSize: 24,
                      fontWeight: '700',
                      position: 'absolute',
                      right: 20,
                      top: 12,
                    }}>
                    VIP
                  </Text>
                ) : null}
              </View>
            </TouchableHighlight>
          </Swipeable>
          {this.state.showChildren === item.current_floor ? (
            <View>
              <FlatList
                data={matching_hoist_requests}
                keyExtractor={this._keyExtractor}
                renderItem={({ item }) => {
                  return (
                    <Swipeable
                      style={[
                        styles.swipeableItem,
                        !this.state.hoist.online && { opacity: 0.3 },
                        item.is_vip && {
                          borderBottomWidth: 5,
                          borderBottomColor: '#F41D1D',
                        },
                        { backgroundColor: '#eee', paddingLeft: 15 },
                      ]}
                      leftButtons={this._getLeftButtons(item)}
                      rightButtons={this._getRightButtons(item)}
                      rightButtonWidth={80}>
                      <TouchableWithoutFeedback>
                        <View
                          style={{
                            flex: 1,
                            flexDirection: 'row',
                            paddingTop: 12,
                            paddingBottom: 12,
                            marginLeft: 28,
                          }}>
                          {item.started_trip_at ? (
                            <Image
                              source={onTripIcon}
                              fadeDuration={0}
                              style={{ width: 35, height: 28, marginLeft: -4 }}
                            />
                          ) : null}
                          {item.direction == 'up' && !item.started_trip_at ? (
                            <Entypo
                              name="arrow-with-circle-up"
                              size={28}
                              color="#227B2D"
                            />
                          ) : null}
                          {item.direction == 'down' && !item.started_trip_at ? (
                            <Entypo
                              name="arrow-with-circle-down"
                              size={28}
                              color="#ED462F"
                            />
                          ) : null}
                          <Text
                            style={{
                              fontSize: 24,
                              fontWeight: '100',
                              textAlign: 'left',
                              color: '#000',
                              paddingLeft: 10,
                            }}>
                            to {item.requested_floor}
                          </Text>
                          <Text
                            style={{
                              fontSize: 11,
                              color: '#545454',
                              marginTop: 12,
                              marginLeft: 5,
                            }}>
                            {item.created_by_name}
                          </Text>
                          {item.is_vip ? (
                            <Text
                              style={{
                                color: '#F41D1D',
                                fontSize: 24,
                                fontWeight: '700',
                                position: 'absolute',
                                right: 20,
                                top: 12,
                              }}>
                              VIP
                            </Text>
                          ) : null}
                        </View>
                      </TouchableWithoutFeedback>
                    </Swipeable>
                  );
                }}
              />
            </View>
          ) : null}
        </View>
      );
    } else if (!item.ended_trip_at || !item.deleted_at) {
      return (
        <Swipeable
          style={[
            styles.swipeableItem,
            (!this.state.hoist.online ||
              (vip_mode && !item.is_vip && !item.started_trip_at)) && {
              opacity: 0.3,
            },
            item.is_vip && {
              borderBottomWidth: 5,
              borderBottomColor: '#F41D1D',
            },
          ]}
          leftButtons={leftButtons}
          rightButtons={rightButtons}
          rightButtonWidth={80}>
          <TouchableWithoutFeedback>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                paddingTop: 12,
                paddingBottom: 12,
                paddingLeft: 15,
              }}>
              {item.started_trip_at ? (
                <Image
                  source={onTripIcon}
                  fadeDuration={0}
                  style={{ width: 35, height: 28, marginLeft: -4 }}
                />
              ) : null}
              {item.direction == 'up' && !item.started_trip_at ? (
                <Entypo name="arrow-with-circle-up" size={28} color="#227B2D" />
              ) : null}
              {item.direction == 'down' && !item.started_trip_at ? (
                <Entypo
                  name="arrow-with-circle-down"
                  size={28}
                  color="#ED462F"
                />
              ) : null}
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: '100',
                  textAlign: 'left',
                  color: '#000',
                  paddingLeft: 10,
                }}>
                to {item.requested_floor}
              </Text>
              <Text
                style={{
                  fontSize: 11,
                  color: '#545454',
                  marginTop: 12,
                  marginLeft: 5,
                }}>
                {item.created_by_name}
              </Text>
              {item.is_vip ? (
                <Text
                  style={{
                    color: '#F41D1D',
                    fontSize: 24,
                    fontWeight: '700',
                    position: 'absolute',
                    right: 20,
                    top: 12,
                  }}>
                  VIP
                </Text>
              ) : null}
            </View>
          </TouchableWithoutFeedback>
        </Swipeable>
      );
    } else {
      return false;
    }
  }

  _getSectionData() {
    let unique_floors = [];

    _.map(this.state.hoist_requests, function (o) {
      if (o.started_trip_at) {
        unique_floors.push({
          floor: o.requested_floor,
          floor_order: o.requested_floor_order,
        });
      } else {
        unique_floors.push({
          floor: o.current_floor,
          floor_order: o.current_floor_order,
        });
      }
    });

    unique_floors = _.uniqBy(unique_floors, function (o) {
      return o.floor;
    }); // After getting all the floors, now de-duplicate.
    unique_floors = _.orderBy(unique_floors, 'floor_order', 'desc'); // put them in the right order.

    let sectionData = [];
    unique_floors.map((floor, i) => {
      filtered_hoist_requests = _.filter(
        this.state.hoist_requests,
        function (o) {
          if (o.current_floor === floor.floor && !o.started_trip_at) {
            return true;
          } else if (o.started_trip_at && o.requested_floor === floor.floor) {
            return true;
          }
        },
      );
      if (filtered_hoist_requests.length)
        sectionData.push({
          title: floor.floor,
          key: i,
          data: filtered_hoist_requests,
        });
    });

    return sectionData;
  }

  // For the list of hoist requests
  _keyExtractor = (item, index) => item.id.toString();

  render() {
    if (this.state.hoist_requests.length < 1) {
      if (this.state.hoist.online) {
        return (
          <Text
            style={{
              padding: 30,
              fontSize: 18,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {i18n.t('TEXT_no_requests')}
          </Text>
        );
      } else {
        return (
          <Text
            style={{
              padding: 30,
              fontSize: 18,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {i18n.t('TEXT_no_requests_offline')}
          </Text>
        );
      }
    } else {
      return (
        <View>
          <SectionList
            renderItem={({ item }) => this._getListItem(item)}
            keyExtractor={this._keyExtractor}
            renderSectionHeader={({ section }) => (
              <View style={styles.sectionHeaderContainer}>
                <Text style={styles.sectionHeaderTitle}>{section.title}</Text>
              </View>
            )}
            sections={this._getSectionData()}
          />
        </View>
      );
    }
  }
}

const styles = {
  sectionHeaderContainer: {
    paddingTop: 15,
    paddingBottom: 5,
    paddingLeft: 15,
    borderBottomWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F6F6F6',
  },
  sectionHeaderTitle: {
    fontWeight: '600',
    fontSize: 14,
  },
  onTripIcon: {
    marginTop: -5,
  },
  swipeableItem: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#c8c8c8',
    marginTop: -1,
    marginBottom: 0,
  },
  swipeableBtn: {
    height: 56,
    paddingTop: 20,
    paddingLeft: 10,
    paddingRight: 10,
  },
  swipeableBtnText: {
    fontSize: 15,
    fontWeight: '300',
  },
};

/////////////////

export class OperatorReservationListScreen extends Component {
  static navigationOptions = {
    // Note: By default the icon is only shown on iOS. Search the showIcon option below.
    tabBarIcon: ({ tintColor }) => (
      <Entypo name="calendar" size={30} color={tintColor} />
    ),
    safeAreaInsets: { top: 50 },
  };

  constructor(props) {
    super(props);
    this.state = {
      hoist: this.props.screenProps.hoist,
      reservations: null,
    };
  }

  componentWillMount() {
    this._fetchReservations();
  }

  _fetchReservations() {
    fetch(
      global.API_URI +
        '/buildings/' +
        this.state.hoist.building_id +
        '/reservations?days_behind=10&days_ahead=360',
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': store.getState().auth.email,
          'X-User-Token': store.getState().auth.auth_token,
        },
      },
    ).then(response => {
      if (response.status === 404) {
      } else {
        response.json().then(reservations => {
          reservations = _.filter(reservations, {
            resource_type: 'BuildingHoist',
            resource_id: this.state.hoist.id,
          });
          this.setState({ reservations: reservations });
        });
      }
    });
  }

  render() {
    if (this.state.reservations) {
      return (
        <ReservationAgenda
          reservations={this.state.reservations}
          building_resource={this.state.hoist}
          resource_type="BuildingHoist"
          hoist={this.state.hoist}
          is_hoist_admin={false}
          _showReservationForm={() => {
            return false;
          }}
          _setNewReservationDate={() => {
            return false;
          }}
        />
      );
    } else {
      return (
        <ActivityIndicator
          style={{
            height: 80,
            marginTop: 20,
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          size="large"
        />
      );
    }
  }
}

/////////////////

/////////////////

export class OperatorRequestArchiveScreen extends Component {
  static navigationOptions = {
    // Note: By default the icon is only shown on iOS. Search the showIcon option below.
    tabBarIcon: ({ tintColor }) => (
      <Entypo name="archive" size={30} color={tintColor} />
    ),
  };

  constructor(props) {
    super(props);
    this.state = {
      hoist: this.props.screenProps.hoist,
      isDayFilterPickerVisible: false,
      archive_filter_date: new Date(),
      hoist_requests: [],
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      activityIndicator: false,
      average_wait_time: null,
    };
  }

  componentDidMount() {
    this._refreshHoistRequests();
  }

  _refreshHoistRequests() {
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/hoist_requests?filter_date=' +
        moment(this.state.archive_filter_date).format(),
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
      },
    )
      .then(response => {
        response.json().then(data => {
          this.setState({
            hoist_requests: data,
            activityIndicator: false,
          });
        });
      })
      .catch(error => {
        console.log(
          'There has been a problem with getting the hoist requests: ' +
            error.message,
        );
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(
          new Error(
            "There was a problem refreshing operator's hoist requests for the archive.",
          ),
        );
      });

    // Need to get the average wait time too.
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/average_wait_time?date=' +
        moment(this.state.archive_filter_date).format(),
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
      },
    )
      .then(response => {
        response.json().then(data => {
          this.setState({
            average_wait_time: data.average_wait_time,
          });
        });
      })
      .catch(error => {
        console.log(
          "There has been a problem with getting the hoist's average wait time: " +
            error.message,
        );
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(
          new Error(
            "There was a problem refreshing operator's hoist average wait time for the archive.",
          ),
        );
      });
  }

  // For the list of hoist requests
  _keyExtractor = (item, index) => item.id;

  render() {
    const colorScheme = Appearance.getColorScheme();


    return (
      <View style={{ flex: 1 }}>
        <Button
          raised
          buttonStyle={{ backgroundColor: '#217da9', margin: 10 }}
          underlayColor="#195e80"
          title={moment(this.state.archive_filter_date).format('MMMM DD, YYYY')}
          onPress={() => this.setState({ isDayFilterPickerVisible: true })}
        />
        <DateTimePicker
          isVisible={this.state.isDayFilterPickerVisible}
          isDarkModeEnabled={colorScheme === 'dark'}
          onConfirm={value => {
            this.setState({
              isDayFilterPickerVisible: false,
              archive_filter_date: value,
              activityIndicator: true,
            });
          }}
          onHideAfterConfirm={value => {
            this._refreshHoistRequests();
          }}
          onCancel={() => this.setState({ isDayFilterPickerVisible: false })}
          mode="date"
          is24Hour={false}
        />

        {this.state.average_wait_time ? (
          <Text
            style={{
              marginTop: 15,
              marginBottom: 20,
              fontSize: 18,
              color: '#555',
              fontWeight: '500',
              textAlign: 'center',
            }}>
            Average Wait Time: {this.state.average_wait_time}
          </Text>
        ) : null}

        {this.state.hoist_requests.length > 0 ? (
          <FlatList
            style={{ borderBottomWidth: 1, borderColor: '#ccc' }}
            data={this.state.hoist_requests}
            keyExtractor={this._keyExtractor}
            renderItem={({ item }) => {
              return (
                <View
                  style={{
                    borderTopWidth: 1,
                    borderColor: '#ddd',
                    paddingTop: 22,
                    paddingBottom: 22,
                    paddingLeft: 20,
                    paddingRight: 20,
                  }}>
                  <Text
                    style={{
                      position: 'absolute',
                      top: 8,
                      right: 15,
                      color: '#888',
                    }}>
                    {moment(item.created_at).format('hh:mma')}
                  </Text>
                  <Text style={{ fontSize: 18 }}>
                    {item.direction == 'up' ? (
                      <Entypo
                        name="arrow-with-circle-up"
                        size={20}
                        color="#227B2D"
                      />
                    ) : (
                      <Entypo
                        name="arrow-with-circle-down"
                        size={20}
                        color="#ED462F"
                      />
                    )}{' '}
                    {item.current_floor} to {item.requested_floor} (
                    {item.created_by})
                  </Text>
                  <Text style={{ paddingTop: 5, fontSize: 12, color: '#666' }}>
                    Wait: {item.wait_time} Trip: {item.trip_time} Run:{' '}
                    {item.run_time}
                  </Text>
                </View>
              );
            }}
          />
        ) : this.state.activityIndicator ? (
          <ActivityIndicator style={{ height: 80 }} size="large" />
        ) : (
          <Text
            style={{
              padding: 20,
              textAlign: 'center',
              fontWeight: '300',
              fontSize: 18,
            }}>
            No hoist requests for this day.
          </Text>
        )}
      </View>
    );
  }
}

/////////////////

const OperatorNavigator = createAppContainer(
  createBottomTabNavigator(
    {
      Grid: {
        screen: OperatorGridScreen,
      },
      List: { screen: OperatorListScreen },
      Archive: { screen: OperatorRequestArchiveScreen },
      ReservationList: { screen: OperatorReservationListScreen },
    },
    {
      tabBarPosition: 'bottom',
      swipeEnabled: false,
      lazy: true,
      tabBarOptions: {
        showLabel: false,
        showIcon: true,
        style: {
          backgroundColor: '#F6F6F6',
        },
        activeTintColor: '#000',
        inactiveTintColor: '#aaa',
      },
    },
  ),
);

/////////////////

export default class OperatorWrapperScreen extends Component {
  static navigationOptions = ({ navigation }) => ({
    title: `${navigation.state.params.hoist.name}`,
    headerTitle: (
      <HeaderTitle
        title={navigation.state.params.hoist.name}
        subTitle={`${navigation.state.params.building.city}, ${navigation.state.params.building.state}`}
      />
    ),
    headerTitleStyle: { alignSelf: 'center' },
    headerLeft: (
      <TouchableHighlight
        onPress={() => navigation.state.params.handleClockOut()}
        style={{ marginRight: 15 }}
        underlayColor="transparent">
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            marginLeft: 10,
            paddingTop: 20,
          }}>
          {Platform.OS === 'ios' ? (
            <View style={{ width: 90, flex: 1, flexDirection: 'row' }}>
              <Entypo name="chevron-thin-left" color="#0679FB" size={25} />
              <Text style={{ fontSize: 18, color: '#0679FB', paddingTop: 2 }}>
                {i18n.t('NAVIGATION_BACK_general')}
              </Text>
            </View>
          ) : (
            <Entypo name="arrow-long-left" color="#000000" size={30} />
          )}
        </View>
      </TouchableHighlight>
    ),
    gesturesEnabled: false,
    safeAreaInsets: { top: 50 },
  });

  constructor(props) {
    super(props);
    this.state = {
      hoist: props.navigation.state.params.hoist,
      building: props.navigation.state.params.building,
      operator: null,
      single_or_paired: i18n.t('TEXT_single'),
      paired_hoist: null,
      paired_hoist_option_list: [],
      online_or_offline: i18n.t('TEXT_online'),
      user_id: store.getState().auth.user_id,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      showConnectivityError: false,
      connectivityLostDuration: null,
      show_next_stop: false,
      is_super_admin: false,
    };
    this.handlePairActionSheetPress =
      this.handlePairActionSheetPress.bind(this);
    this.showPairActionSheet = this.showPairActionSheet.bind(this);

    this._clockOut = this._clockOut.bind(this);
  }

  componentDidMount() {
    this.mounted = true;
    this.props.navigation.setParams({
      handleClockOut: this._clockOut.bind(this),
    }); // This is here so that the headerRight TouchableHighlight can access the _clockOut function. See: https://github.com/react-community/react-navigation/issues/145

    Segment.identifyWithTraits(store.getState().auth.user_id.toString(), {
      email: store.getState().auth.email,
    });

    this._getOperator();

    // For the ActionSheet Component which shows the list of hoists to pair.
    this.paired_hoist_option_list = [i18n.t('TEXT_cancel')];
    const hoist_id = this.state.hoist.id;
    const other_hoists = _.filter(this.state.building.hoists, function (o) {
      return o.id != hoist_id && o.personnel_enabled;
    }); // Filter the list of hoists so you only see other hoists that can be paired.
    other_hoists.map(hoist => {
      this.paired_hoist_option_list.push(hoist.name);
    });

    this._refreshHoistStatus();

    this.setState({ paired_hoist_option_list: this.paired_hoist_option_list });

    // If the hoist already is paired, set the paired hoist.
    if (this.state.hoist.paired_hoist_id) {
      paired_hoist = _.find(this.state.building.hoists, {
        id: this.state.hoist.paired_hoist_id,
      });
      this.setState({
        paired_hoist: paired_hoist,
        single_or_paired: i18n.t('TEXT_paired'),
      });
    }
    this.hoistStatusInterval = setInterval(
      () => this._refreshHoistStatus(),
      2000,
    );

    // Check to make sure they have network connectivity, and alert them if they don't.
    NetInfo.addEventListener(state => {
      console.log(state.isConnected);
      this._handleFirstConnectivityChange(state.isConnected);
    });

    if (Platform.OS === 'ios') Notifications.setBadgeCountAsync(0);

    const roles = store.getState().auth.roles;
    roles.map(role => {
      if (role.name === 'admin') {
        this.setState({ is_super_admin: true });
      }
    });
  }

  componentWillUnmount() {
    this.mounted = false;
    clearInterval(this.hoistStatusInterval);
  }

  _refreshHoistStatus() {
    fetch(global.API_URI + '/building_hoists/' + this.state.hoist.id, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token,
      },
    }).then(response => {
      response.json().then(data => {
        let online_or_offline = i18n.t('TEXT_online');
        if (!data.online) {
          online_or_offline = i18n.t('TEXT_offline');
        }

        let single_or_paired = i18n.t('TEXT_single');
        if (data.paired_hoist) {
          single_or_paired = i18n.t('TEXT_paired');
        }

        this.setState({
          hoist: data,
          paired_hoist: data.paired_hoist,
          online_or_offline: online_or_offline,
          single_or_paired: single_or_paired,
          next_reservation: data.next_reservation,
        });
        // console.log(data);
      });
    });
  }

  _getOperator() {
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/get_operator',
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
      },
    ).then(response => {
      response.json().then(data => {
        // console.log(data);
        if (this.mounted) {
          this.setState({
            operator: data,
          });
        }
      });
    });
  }

  _startOperatingHoist() {
    console.log("Changing the hoist's Operator to the current user.");

    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/set_operator',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
        body: JSON.stringify({
          user_id: store.getState().auth.user_id,
        }),
      },
    )
      .then(response => {
        response.json().then(data => {
          this.setState({
            operator: data.current_operator,
            online_or_offline: i18n.t('TEXT_online'),
          });

          this._getOperator();
        });
      })
      .catch(error => {
        console.log('Hoist operator COULD NOT be set: ' + error.message);
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(new Error('Operator failed to clock out.'));
      });
  }

  _clockOut() {
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/set_operator',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
        body: JSON.stringify({
          user_id: null,
        }),
      },
    )
      .then(response => {
        response.json().then(data => {
          this.setState({
            operator: null,
          });
          clearInterval(this.hoistRequestsInterval);
          this.props.navigation.goBack();
        });
      })
      .catch(error => {
        console.log('Hoist operator COULD NOT clock out: ' + error.message);
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(new Error('500 when trying to clock out.'));
      });
  }

  _createHoistRequest(hoist_request) {
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/hoist_requests/',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
        body: JSON.stringify({
          hoist_request: hoist_request,
        }),
      },
    )
      .then(response => {})
      .catch(error => {});
  }

  _createDemoHoistRequests(n = 4) {
    const active_floors = _.filter(this.state.building.floors, 'active');
    const max_floor_index = this.state.building.floors.length - 1;

    for (var i = 0; i <= n; i++) {
      let current_floor =
        active_floors[_.random(0, max_floor_index)].short_code;
      let requested_floor =
        active_floors[_.random(0, max_floor_index)].short_code;

      while (current_floor === requested_floor)
        requested_floor =
          active_floors[_.random(0, max_floor_index)].short_code;

      const hoist_request = {
        building_hoist_id: this.state.hoist.id,
        current_floor: current_floor,
        requested_floor: requested_floor,
        created_by_id: this.state.user_id,
      };

      this._createHoistRequest(hoist_request);
    }
  }

  // Fires whenenver connectivity checked.
  _handleFirstConnectivityChange(isConnected) {
    if (isConnected && this.mounted) {
      this.setState({ showConnectivityError: false });
      clearInterval(this.connectionTimeout);
      if (this.state.connectivityLostDuration) {
        this._reportLostConnectivity();
      }
      // console.log('Online');
      // console.log('connectivityLostDuration: ' + this.state.connectivityLostDuration);
    } else {
      this.setState({ showConnectivityError: true });
      this.connectionTimeout = setInterval(
        () =>
          this.setState({
            connectivityLostDuration:
              this.state.connectivityLostDuration + 2000,
          }),
        2000,
      );
      // console.log('Offline');
      // console.log('connectivityLostDuration: ' + this.state.connectivityLostDuration);
    }
  }

  _reportLostConnectivity() {
    // console.log('Online after' + this.state.connectivityLostDuration);

    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/report_lost_connectivity',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
        body: JSON.stringify({
          duration: this.state.connectivityLostDuration,
        }),
      },
    )
      .then(response => {
        // console.log("Lost connectivity of: " + this.state.connectivityLostDuration + " seconds reported.");
        this.setState({ connectivityLostDuration: null });
      })
      .catch(error => {});
  }

  // Pairing the hoist
  _setSelectedPairedOption(selectedOption) {
    if (selectedOption == i18n.t('TEXT_paired')) {
      this.PairActionSheet.show();
    } else {
      this.setState({
        single_or_paired: i18n.t('TEXT_single'),
        paired_hoist: null,
      });
      this._unpairHoist();
    }

    this.setState({ single_or_paired: selectedOption });
  }

  _setSelectedOnlineOption(selectedOption) {
    if (selectedOption == i18n.t('TEXT_online')) {
      this.setState({ online_or_offline: selectedOption });
      this._changeHoistStatus(true);
    } else {
      Alert.alert(
        i18n.t('ALERT_TITLE_operator_offline'),
        i18n.t('ALERT_BODY_operator_offline'),
        [
          {
            text: i18n.t('ALERT_OPTION_operator_stay_online'),
            onPress: () => {
              this.setState({ online_or_offline: i18n.t('TEXT_online') });
            },
            style: 'cancel',
          },
          {
            text: i18n.t('ALERT_OPTION_operator_go_offline'),
            onPress: () => {
              this._changeHoistStatus(false);
              this.setState({ online_or_offline: selectedOption });
            },
          },
        ],
      );
    }
  }

  _changeHoistStatus(is_online) {
    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/set_status',
      {
        method: 'PATCH',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
        body: JSON.stringify({
          online: is_online,
        }),
      },
    )
      .then(response => {
        this._refreshHoistStatus();
      })
      .catch(error => {
        console.log(
          'Hoist operator COULD NOT change hoist status: ' + error.message,
        );
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(
          new Error('500 when trying to change hoist status.'),
        );
      });
  }

  showPairActionSheet() {
    this.PairActionSheet.show();
  }

  handlePairActionSheetPress(i) {
    if (i != 0) {
      let paired_hoist = _.find(this.state.building.hoists, {
        name: this.paired_hoist_option_list[i],
      });
      this.setState({
        single_or_paired: i18n.t('TEXT_paired'),
        paired_hoist: paired_hoist,
      });
      this._pairHoist();
    } else {
      this.setState({
        single_or_paired: i18n.t('TEXT_single'),
      });
    }
  }

  _pairHoist() {
    console.log('pairing hoist');

    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/pair_hoist',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
        body: JSON.stringify({
          building_hoist_id: this.state.hoist.id,
          paired_hoist_id: this.state.paired_hoist.id,
        }),
      },
    )
      .then(response => {
        response.json().then(data => {
          console.log('hoist paired. ' + data);
          this.setState({ hoist: data });
        });
      })
      .catch(error => {
        console.log('Hoist COULD NOT be paired: ' + error.message);
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(new Error('500 when trying to pair hoist.'));
      });
  }

  _unpairHoist() {
    console.log('unpairing hoist');

    fetch(
      global.API_URI +
        '/building_hoists/' +
        this.state.hoist.id +
        '/unpair_hoist',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-User-Email': this.state.email,
          'X-User-Token': this.state.auth_token,
        },
        body: JSON.stringify({
          building_hoist_id: this.state.hoist.id,
        }),
      },
    )
      .then(response => {
        response.json().then(data => {
          console.log('hoist unpaired. ' + data);
          this.setState({ hoist: data, paired_hoist: null });
        });
      })
      .catch(error => {
        console.log('Hoist COULD NOT be unpaired: ' + error.message);
        Sentry.setUser({
          email: this.state.email,
        });
        Sentry.captureException(new Error('500 when trying to unpair hoist.'));
      });
  }

  render() {
    if (!this.state.operator) {
      return (
        <View style={{ backgroundColor: '#fff', flex: 1 }}>
          <Text
            style={{
              padding: 30,
              color: '#444',
              fontSize: 25,
              marginTop: 110,
              textAlign: 'center',
              marginBottom: 8,
              fontWeight: '300',
            }}>
            {i18n.t('TITLE_no_operator')}
          </Text>
          <Button
            raised
            title={i18n.t('BUTTON_start_operating')}
            containerStyle={{ marginHorizontal: 20 }}
            buttonStyle={{ backgroundColor: '#26a69a' }}
            onPress={() => this._startOperatingHoist()}
          />
        </View>
      );
    } else if (
      parseInt(this.state.operator.user_id, 10) !=
      parseInt(this.state.user_id, 10)
    ) {
      return (
        <View style={{ backgroundColor: '#fff', flex: 1 }}>
          <Text
            style={{
              padding: 30,
              color: '#444',
              fontSize: 25,
              marginTop: 110,
              textAlign: 'center',
              marginBottom: 8,
              fontWeight: '300',
            }}>
            {i18n.t('TITLE_opeartor_active')}
          </Text>
          <Button
            raised
            title={i18n.t('BUTTON_take_over_hoist')}
            containerStyle={{ marginHorizontal: 20 }}
            buttonStyle={{ backgroundColor: '#26a69a' }}
            onPress={() => this._startOperatingHoist()}
          />
        </View>
      );
    } else {
      return (
        <View
          style={{
            backgroundColor: '#fff',
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'flex-start',
          }}>
          {this.state.next_reservation ? (
            <View style={{ backgroundColor: '#FD7C3C', padding: 5 }}>
              <Text style={{ textAlign: 'center', color: '#fff' }}>
                Reminder: {this.state.next_reservation.company_name} reservation
                at{' '}
                {moment(this.state.next_reservation.start_time).format(
                  'hh:mma',
                )}
                .
              </Text>
              <Text style={{ textAlign: 'center', color: '#fff' }}>
                {this.state.next_reservation.trade}
              </Text>
            </View>
          ) : null}

          {this.state.showConnectivityError ? (
            <Modal
              animationType="fade"
              transparent
              visible={this.state.showConnectivityError}
              presentationStyle="overFullScreen"
              style={{ position: 'absolute', top: 100 }}>
              <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', flex: 1 }}>
                <View
                  style={{
                    marginTop: 120,
                    paddingLeft: 15,
                    paddingRight: 15,
                  }}>
                  <Text
                    style={{
                      color: '#fff',
                      fontSize: 46,
                      textAlign: 'center',
                    }}>
                    Offline
                  </Text>

                  <Text
                    style={{
                      color: '#fff',
                      fontSize: 24,
                      textAlign: 'center',
                    }}>
                    Please connect to the internet.
                  </Text>
                </View>
              </View>
            </Modal>
          ) : null}

          <View style={{ height: 22, marginTop: 15 }}>
            <SegmentedControls
              containerStyle={{
                flex: 1,
                height: 22,
                marginLeft: 15,
                marginRight: 15,
              }}
              optionContainerStyle={{ paddingTop: 2 }}
              optionStyle={{ fontSize: 13 }}
              options={[i18n.t('TEXT_online'), i18n.t('TEXT_offline')]}
              selectedTint={'#fff'}
              tint={
                this.state.online_or_offline == i18n.t('TEXT_online')
                  ? '#159707'
                  : 'red'
              }
              backTint={'#fff'}
              onSelection={this._setSelectedOnlineOption.bind(this)}
              selectedOption={this.state.online_or_offline}
            />
          </View>

          <View
            style={{
              height: 22,
              marginTop: 15,
              marginHorizontal: 15,
              flexDirection: 'row',
              justifyContent: 'flex-start',
            }}>
            <SegmentedControls
              containerStyle={{ height: 22, marginRight: 15, width: 130 }}
              optionContainerStyle={{ paddingTop: 2 }}
              optionStyle={{ fontSize: 13 }}
              options={[
                { label: 'On', value: true },
                { label: 'Off', value: false },
              ]}
              extractText={option => option.label}
              testOptionEqual={(selectedValue, option) =>
                selectedValue === option.value
              }
              selectedTint={'#fff'}
              tint={this.state.show_next_stop ? '#159707' : 'red'}
              backTint={'#fff'}
              onSelection={selectedOption =>
                this.setState({ show_next_stop: selectedOption.value })
              }
              selectedOption={this.state.show_next_stop}
            />
            <Text style={{ fontWeight: '700', paddingTop: 3 }}>Auto-Pilot</Text>
          </View>

          <View style={{ height: 35 }}>
            <View
              style={{
                marginTop: 15,
                marginLeft: 15,
                marginRight: 5,
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              {this.state.hoist.pairing_enabled ? (
                <SegmentedControls
                  containerStyle={{ width: 130, height: 22 }}
                  optionContainerStyle={{ paddingTop: 2 }}
                  optionStyle={{ fontSize: 13 }}
                  options={[i18n.t('TEXT_single'), i18n.t('TEXT_paired')]}
                  selectedTint={'#fff'}
                  tint={'#FD7C3C'}
                  backTint={'#fff'}
                  onSelection={this._setSelectedPairedOption.bind(this)}
                  selectedOption={this.state.single_or_paired}
                />
              ) : null}

              <View>
                {this.state.paired_hoist ? (
                  <Text
                    style={{
                      paddingTop: 5,
                      fontSize: 13,
                      color: '#444',
                      textAlign: 'right',
                    }}>
                    <Text style={{ fontWeight: '600' }}>
                      {this.state.paired_hoist.name}
                    </Text>
                    {this.state.paired_hoist.online ? (
                      <Text>
                        {this.state.paired_hoist.direction == 'up' ? (
                          <Entypo name="arrow-up" size={14} color="#159F06" />
                        ) : null}
                        {this.state.paired_hoist.direction == 'down' ? (
                          <Entypo name="arrow-down" size={14} color="#F34C4C" />
                        ) : null}
                        {this.state.paired_hoist.location + ' '
                          ? this.state.paired_hoist.location
                          : '-- '}
                      </Text>
                    ) : (
                      <Text style={{ fontWeight: '600' }}>
                        : <Entypo name="new" size={16} color="#F84F0E" />{' '}
                        {i18n.t('TEXT_offline')}
                      </Text>
                    )}
                    {this.state.paired_hoist.operator
                      ? ' (' + this.state.paired_hoist.operator + ')'
                      : ` (${i18n.t('no_opeartor_label')})`}
                  </Text>
                ) : null}
              </View>
            </View>
          </View>

          {this.state.is_super_admin ? (
            <View style={{ marginTop: 15, height: 35 }}>
              <TouchableHighlight
                onPress={() => this._createDemoHoistRequests()}
                style={{
                  backgroundColor: '#666',
                  borderRadius: 4,
                  width: 160,
                  height: 35,
                  paddingTop: 10,
                  paddingRight: 5,
                  marginHorizontal: 15,
                }}>
                <Text
                  style={{ fontSize: 15, textAlign: 'center', color: '#fff' }}>
                  Add Demo Requests
                </Text>
              </TouchableHighlight>
            </View>
          ) : null}

          <View style={{ marginTop: 10, flex: 1 }}>
            <View>
              <Text
                style={{
                  paddingLeft: 15,
                  fontSize: 24,
                  marginTop: 12,
                  marginBottom: 5,
                  fontWeight: '400',
                }}>
                {i18n.t('TEXT_requests')}
              </Text>
              <Text
                style={{
                  paddingLeft: 15,
                  fontSize: 16,
                  marginBottom: 15,
                }}>
                {this.state.hoist.name}:
                {this.state.hoist.direction == 'up' ? (
                  <Entypo name="arrow-up" size={16} color="#159F06" />
                ) : null}
                {this.state.hoist.direction == 'down' ? (
                  <Entypo name="arrow-down" size={16} color="#F34C4C" />
                ) : null}
                {this.state.hoist.location ? this.state.hoist.location : ' --'}
                {this.state.operator
                  ? ' (' + this.state.operator.name + ')'
                  : null}
                {this.state.hoist.avg_wait_time
                  ? '\nAvg Wait: ' + this.state.hoist.avg_wait_time
                  : null}
              </Text>
            </View>

            <OperatorNavigator
              screenProps={{
                hoist: this.state.hoist,
                building: this.state.building,
                show_next_stop: this.state.show_next_stop,
              }}
            />
          </View>

          <ActionSheet
            ref={o => (this.PairActionSheet = o)}
            title={i18n.t('ACTIONSHEET_TITLE_operator_pair_hoist')}
            options={this.paired_hoist_option_list}
            cancelButtonIndex={0}
            onPress={this.handlePairActionSheetPress}
          />
        </View>
      );
    }
  }
}
