import React, { Component, useState, useEffect, useRef } from 'react';
import { Animated, View, Text, Modal, ActivityIndicator, TouchableHighlight, TouchableOpacity, Alert, Platform} from 'react-native';
import { Entypo } from '@expo/vector-icons';
import _ from 'lodash';
import { Audio } from 'expo-av';
import moment from 'moment';
import * as Sentry from 'sentry-expo';

import sound from '../../assets/sounds/067734966-ice-vibes-notification.wav'

window.working = false;

Audio.setAudioModeAsync({
  playsInSilentModeIOS: true,
  interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
  playThroughEarpieceAndroid: Platform.OS === 'android',
  allowsRecordingIOS: false,
  interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
  staysActiveInBackground: true,
  shouldDuckAndroid: false
});

const playSound = _.debounce(async () => {
  const soundObject = new Audio.Sound();
  try {
    await soundObject.loadAsync(sound);
    await soundObject.playAsync();
  } catch (error) {
    Sentry.captureException(new Error('The notification sound could not be loaded'));
  }
}, 3000);

const FadeInView = (props) => {
  const fadeAnim = useRef(new Animated.Value(100)).current  // Initial value for opacity: 100

  const pulse = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 0.3, useNativeDriver: true }),
    ]).start(() => pulse());
  };

  useEffect(() => {
    const timeout = setTimeout(() => pulse(), 800);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <Animated.View
      style={{
        ...props.style,
        opacity: fadeAnim, // Bind opacity to animated value
      }}
    >
      {props.children}
    </Animated.View>
  );
}

export default class OperatorButtonGrid extends Component {

  constructor(props){
    super(props);
    this.state = {
      modalVisible: false,
      building: props.building,
      hoist: props.hoist,
      hoist_requests: this.props.data,
      hoist_requests_by_floor_title: '',
      current_floor: '',
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      last_acknowledgement_at: moment().subtract(5, "seconds"),
      show_next_stop: props.show_next_stop || false
    };
  }

  componentWillReceiveProps(nextProps){
    this.setState({
      hoist_requests: nextProps.data,
      hoist: nextProps.hoist,
      show_next_stop: nextProps.show_next_stop
    });
  }

  _setHoistRequestAsLoading(hoist_request){
    let index = this.state.hoist_requests.indexOf(hoist_request);
    hoist_request.loading = true;
    this.state.hoist_requests[index] = hoist_request;
    this.setState({hoist_requests: this.state.hoist_requests});
  }

  _handleStartTrip(hoist_requests){
    hoist_requests.forEach(function(hoist_request){
      this._startTrip(hoist_request);
    }, this);
  }

  _startTrip(hoist_request) {
    console.log('Start Trip.');
    hoist_request.started_trip_at = new Date();

    fetch(global.API_URI + '/hoist_requests/' + hoist_request.id, {
     method: 'PATCH',
     headers: {
       Accept: 'application/json',
       'Content-Type': 'application/json',
       'X-User-Email': this.state.email,
       'X-User-Token': this.state.auth_token
    },
     body: JSON.stringify({
       hoist_request: {
         started_trip_at: hoist_request.started_trip_at,
         acknowledged_by_id: store.getState().auth.user_id,
         building_hoist_id: this.state.hoist.id
       }
     })
    }).then((response) => {

    }).catch((error) => {
      console.log('Hoist request COULD NOT be started: ' + error.message);
    });
  }

  _handleCompleteTrip(hoist_requests){
    hoist_requests.forEach(function(hoist_request){
      this._completeTrip(hoist_request);
    }, this);
  }

  _completeTrip(hoist_request) {
    console.log('Complete Trip.');
    hoist_request.ended_trip_at = new Date();

    fetch(global.API_URI + '/hoist_requests/' + hoist_request.id, {
     method: 'PATCH',
     headers: {
       Accept: 'application/json',
       'Content-Type': 'application/json',
       'X-User-Email': this.state.email,
       'X-User-Token': this.state.auth_token
    },
     body: JSON.stringify({
       hoist_request: {
         ended_trip_at: hoist_request.ended_trip_at
       }
     })
    }).then((response) => {

    }).catch((error) => {
      console.log('Hoist request COULD NOT be completed: ' + error.message);
    });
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
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {

    }).catch((error) => {
      console.log('Hoist request COULD NOT be deleted: ' + error.message);
    });
  }

  _getRequestDirection(current_floor, requested_floor) {

    // There's a situation that's getting called where current_floor and requested_floor are undefined, so test for it.
    if(!current_floor || !requested_floor)
      return null;

    let current_floor_obj = this.state.building.floors.find(obj => obj.short_code === current_floor);
    let requested_floor_obj = this.state.building.floors.find(obj => obj.short_code === requested_floor);

    var direction = 'down';
    if(current_floor_obj.floor_order < requested_floor_obj.floor_order)
      direction = 'up';

    return direction;

  }

  _getNextStop(){
    let floor = this.state.building.floors[0];
    let nextFloors = [];
    let location_floor = this.state.building.floors.find(obj => obj.short_code === this.state.hoist.location);

    if(!location_floor)
      return false

    // Get the requests that are currently on a trip.
    const onTripRequests = _.filter(this.state.hoist_requests, (request) => {
      return !_.isEmpty(request.started_trip_at);
    });

    const waitingRequests = _.filter(this.state.hoist_requests, (request) => {
      return _.isEmpty(request.started_trip_at);
    });

    const waitingRequestsInCurrentDirection = _.filter(waitingRequests, (request) => {
      return request.direction == this.state.hoist.direction;
    });

    const waitingRequestsInOppositeDirection = _.filter(waitingRequests, (request) => {
      return request.direction != this.state.hoist.direction;
    });

    if(!_.isEmpty(onTripRequests)){
      nextFloors = _.concat(nextFloors, _.map(onTripRequests, 'requested_floor_order'));
    }

    if(!_.isEmpty(waitingRequestsInCurrentDirection)){
      nextFloors = _.concat(nextFloors, _.map(waitingRequestsInCurrentDirection, 'current_floor_order'));
    }

    nextFloors = _.uniq(nextFloors).sort((a, b) => a - b);

    const origin_floor_short_code = this.state.hoist.location ? this.state.hoist.location : !_.isEmpty(onTripRequests) ? onTripRequests[0].requested_floor : floor.short_code;
    const origin_floor = this.state.building.floors.find(obj => obj.short_code === origin_floor_short_code);

    // console.log("\n\n================\n");
    // console.log("Direction: ", this.state.hoist.direction);
    // console.log("Origin Floor: ", origin_floor);


    let floors_past_last_stop = [];
    if(this.state.hoist.direction === "down"){
      nextFloors = _.reverse(nextFloors); //
      nextFloors = _.dropWhile(nextFloors, (n) => n > origin_floor.floor_order);

      if(_.isEmpty(onTripRequests))
        floors_past_last_stop = _.map(_.filter(waitingRequestsInOppositeDirection, (request) => {
          return request.current_floor_order <= location_floor.floor_order;
        }), "current_floor_order").sort((a, b) => a - b)[0];

    }else{
      nextFloors = _.dropWhile(nextFloors, (n) => n < origin_floor.floor_order);

      if(_.isEmpty(onTripRequests))
        floors_past_last_stop = _.reverse(_.map(_.filter(waitingRequestsInOppositeDirection, (request) => {
          return request.current_floor_order >= location_floor.floor_order;
        }), "current_floor_order").sort((a, b) => a - b))[0];
    }

    nextFloors = _.uniq(_.concat(nextFloors, floors_past_last_stop));

    // console.log("Next Floors after process: ", nextFloors);

    const closest_floor = {"floor_order": nextFloors[0]};

    floor = this.state.building.floors.find(obj => obj.floor_order === closest_floor.floor_order);

    // console.log("Next Stop: ", floor);

    return floor;
  }

  _getSortedRequests(){

    let sorted_requests = [];

    _.forEachRight(this.state.hoist_requests, function(o) {
      o.order = o.current_floor_order;

      if(o.started_trip_at){
        o.order = o.requested_floor_order;
      }
      sorted_requests.push(o);
    });

    sorted_requests = _.orderBy(sorted_requests, 'order', 'desc');

    return sorted_requests;

  }

  render(){
    // console.log("props");
    // console.log(this.props);

    let floor_buckets = [];
    let sorted_requests = this._getSortedRequests();

    /////// Take note of the newest request so we can highlight it.
    // Filter the requests list by only unacknowledged requests.
    const unacknowledged_request_ids = _.map(_.filter(this.state.hoist_requests, (request) => {
      return request.acknowledged_by_id == null && moment(request.created_at).isAfter(this.state.last_acknowledgement_at)
    }), 'id');

    if(!_.isEmpty(unacknowledged_request_ids))
      playSound();

    const floorButtons = sorted_requests.map((hoist_request) => {


      let floor_to_show = hoist_request.current_floor;

      if (hoist_request.started_trip_at){
        floor_to_show = hoist_request.requested_floor;
      }

      let onTrip = _.filter(this.state.hoist_requests, function(o){
        return (o.started_trip_at != null && o.requested_floor == floor_to_show && o.direction == hoist_request.direction);
      });

      // Calculate the next stop.
      let nextStop = false;
      if(
        this.state.show_next_stop &&
        this._getNextStop() &&
        this._getNextStop().short_code == floor_to_show &&
        (hoist_request.direction === this.state.hoist.direction ||
          hoist_request === _.head(sorted_requests) ||
          hoist_request === _.last(sorted_requests)
        )
      ){
        nextStop = true;
      }

      // See if there are any VIP requests.
      let vip_mode = false;
      let vip_requests = _.filter(sorted_requests, {is_vip: true});
      if(vip_requests.length > 0)
        vip_mode = true;

      // See if this button has a VIP request in it.
      let is_vip = false;
      sorted_requests.map((hoist_request) => {
        if (!hoist_request.started_trip_at && floor_to_show == hoist_request.current_floor && hoist_request.is_vip)
          is_vip = true;
        else if(hoist_request.started_trip_at && floor_to_show == hoist_request.requested_floor && hoist_request.is_vip){
          is_vip = true;
        }
      });


      if ( !_.find(floor_buckets, {floor: floor_to_show, direction: hoist_request.direction}) ){ // Check to see if this current floor has been returned already.

        floor_buckets.push({floor: floor_to_show, direction: hoist_request.direction}); // Since it isn't shown in the grid yet, add it to the array of floors shown in the grid.

        return(
          <TouchableHighlight
            style={[
              styles.floorBtn,
              (!this.state.hoist.online || (vip_mode && !is_vip && onTrip.length < 1) || hoist_request.loading) && {opacity: .3},
              is_vip && {backgroundColor: '#F41D1D', borderColor: '#790000'},
              _.includes(unacknowledged_request_ids, hoist_request.id) && {backgroundColor: '#ff9900'},
              nextStop && {backgroundColor: 'green'}
            ]}
            underlayColor="#F2FBFF"
            onPress={() => {

              this.setState({last_acknowledgement_at: new Date()});

              this._setHoistRequestAsLoading(hoist_request);

              if(hoist_request.started_trip_at){
                let car = _.filter(this.state.hoist_requests, {requested_floor: floor_to_show, direction: hoist_request.direction, ended_trip_at: null});
                this._handleCompleteTrip(car);
              }else{
                let car = _.filter(this.state.hoist_requests, {current_floor: floor_to_show, direction: hoist_request.direction, started_trip_at: null});
                this._handleStartTrip(car);
              }
            }}
            onLongPress={()=>{
              Alert.alert(
                'Delete this request?',
                null,
                [
                  {
                    text: 'Cancel',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                  },
                  {
                    text: 'Delete',
                    onPress: () => { this._setHoistRequestAsLoading(hoist_request); this._deleteHoistRequest(hoist_request); },
                    style: 'destructive'
                  },
                ]
              );
            }}
            key={hoist_request.id}>
            <View>
              {hoist_request.loading &&
              <View style={{position: 'absolute', top: 0, left: -8, width: 85, height: 80, borderRadius: 10, zIndex:10}}>
                <ActivityIndicator
                  style={{ height: 80 }}
                  size="large"
                />
              </View>
              }
              {hoist_request.direction == 'up' && onTrip.length < 1 ? <Entypo style={styles.directionIcon} size={28} name='chevron-up' color={is_vip || nextStop ? '#fff' : '#227B2D'} /> : <Entypo color='transparent' style={styles.directionIcon} size={28} name='chevron-up' />}
              <View style={{flex: 1, flexDirection: 'row'}}>
                {onTrip.length > 0 ? <Entypo name='chevron-left' style={[styles.onTripIcon, {marginRight: -6}]} size={20} color={is_vip || nextStop ? '#fff' : '#444'} /> : null}
                <Text style={[styles.floorBtnText, (is_vip || nextStop) && {color: '#fff'}]}>{floor_to_show}</Text>
                {onTrip.length > 0 ? <Entypo name='chevron-right' style={[styles.onTripIcon, {marginLeft: -10}]} size={20} color={is_vip || nextStop ? '#fff' : '#444'} /> : null}
              </View>
              {hoist_request.direction == 'down' && onTrip.length < 1 ? <Entypo name='chevron-down' style={styles.directionIcon} size={28} color={is_vip || nextStop ? '#fff' : '#ED462F'} /> : null}
            </View>
          </TouchableHighlight>
        )
      }

    });

    return(
      <View>
        <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>
          {floorButtons}
        </View>

        { !_.isEmpty(unacknowledged_request_ids) ?
        <Modal
        animationType="slide"
        transparent
        visible={true}
        onRequestClose={() => {alert("Modal has been closed.")}}
        >
          <TouchableOpacity
            onPress={()=>this.setState({last_acknowledgement_at: new Date()})}
            style={{flex: 10, backgroundColor: 'white', opacity: 0.3}}>
          </TouchableOpacity>
          <TouchableOpacity
            style={{backgroundColor: '#000', paddingVertical: 8, paddingHorizontal: 10, width: '100%', flex: 1, flexWrap: 'wrap', alignSelf: 'flex-end', justifyContent: 'center', alignItems: 'center'}}
            onPress={()=>this.setState({last_acknowledgement_at: new Date()})}>
            <FadeInView>
              <Text style={{color: '#fff', fontSize: 14, textAlign: 'center'}}>New Request! Tap the flashing icon above to acknowledge.</Text>
            </FadeInView>
          </TouchableOpacity>
        </Modal>
        : null }

      </View>
    )
  }
}

const styles = {
  floorBtn:{
    borderWidth: 1,
    borderColor: '#979797',
    borderRadius: 10,
    flex: 0,
    width: 80,
    height: 80,
    alignItems: 'center',
    marginLeft: 10,
    marginBottom: 10
  },
  floorBtnText:{
    fontSize: 30,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    color: '#444',
    fontWeight: '500',
    textAlign: 'center',
    width: 45,
    height: 40,
    marginTop: -12,
    marginBottom: 0,
    zIndex: 100,
  },
  directionIcon: {
    textAlign: 'center'
  },
  onTripIcon:{
    marginTop: -7,
    zIndex: 101,
    backgroundColor: 'transparent',
  },

}
