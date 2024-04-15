import React, { Component } from 'react';
import { View, Text, TextInput, ActivityIndicator, ScrollView, Picker, Modal, TouchableOpacity, Platform, Alert } from 'react-native';
import { Button, ButtonGroup, CheckBox } from "react-native-elements";
import _ from 'lodash';
import i18n from 'i18n-js';
import DateTimePicker from 'react-native-modal-datetime-picker';
import { Appearance } from 'react-native-appearance';
import moment from 'moment';
import 'moment-timezone';
import Communications from 'react-native-communications';
import { RRule, RRuleSet, rrulestr } from 'rrule';


export default class ReservationForm extends Component {
  
  
  constructor(props) {
    super(props);
    this.state = {
      building: this.props.screenProps.building,
      building_resource: this.props.screenProps.building_resource,
      reservation_enabled_resources: [],
      tradeModalVisible: false,
      isStartTimePickerVisible: false,
      isEndTimePickerVisible: false,
      isRecurringUntilPickerVisible: false,
      active_reservation_id: null,
      start_time: null,
      end_time: null,
      is_recurring: false,
      approval_status: null,
      approval_details: {},
      overwrite_recurring_date: false,
      recurring_rules: null,
      recurring_interval: 1,
      rrule_exdates: null,
      recurring_byweekday_indexes: [],
      recurring_until_date: moment().add(7, 'days').toDate(),
      rrule_text: null,
      reservation_email: store.getState().auth.email,
      company: null,
      area: null,
      activity: null,
      contact_name: null,
      contact_phone_number: null,
      trade: store.getState().auth.trade,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
      completed_request: false,
      status: 'pending',
      resource_type: this.props.screenProps.resource_type,
      floorModalVisible: false,
      resourceModalVisible: false,
      isRerservationSubmissionBtnDisabled: false,
      is_hoist_admin: false,
    };
  }

  componentWillMount(){

    const roles = store.getState().auth.roles
    roles.map((role) => {
      if(role.name == 'hoist_admin' && role.resource_type == 'Building' && role.resource_id == this.state.building.id){
        this.setState({is_hoist_admin: true});
      }
    });

  }

  componentDidMount(){

    if(this.props.screenProps.active_reservation){
      const active_reservation = this.props.screenProps.active_reservation

      let reservation = {
        active_reservation_id: active_reservation.id,
        start_time: moment(active_reservation.start_time).tz(this.state.building.time_zone).toISOString(true),
        end_time: active_reservation.end_time,
        reservation_email: active_reservation.created_by_email,
        company: active_reservation.company,
        area: active_reservation.area,
        activity: active_reservation.activity,
        trade: active_reservation.trade,
        contact_name: active_reservation.contact_name,
        contact_phone_number: active_reservation.contact_phone_number,
        completed_request: true,
        status: active_reservation.status,
        approval_details:{}
      };

      if(active_reservation.recurring_rules){
        const rrule = this._parseRRule(active_reservation.recurring_rules);
        reservation.is_recurring = true;
        reservation.recurring_rules = active_reservation.recurring_rules;
        reservation.recurring_interval = rrule.interval || 1;
        reservation.rrule_exdates = rrule.exdates;
        reservation.recurring_byweekday_indexes = rrule.byweekday;
        reservation.recurring_until_date= new Date(rrule.until);
        reservation.rrule_text = rrulestr(active_reservation.recurring_rules).toText();
      }

      this.setState(reservation);
    }else{
      let start_time = moment().hour(7).minute(0).second(0).millisecond(0).toISOString(true);
      let end_time = moment().hour(8).minute(0).second(0).millisecond(0).toISOString(true);

      // If there is a date set from the action button, use that.
      if (this.props.screenProps.reservation_date){
        start_time = moment(this.props.screenProps.reservation_date).hour(7).minute(0).second(0).millisecond(0).toISOString(true);
        end_time = moment(this.props.screenProps.reservation_date.clone()).hour(8).minute(0).second(0).millisecond(0).toISOString(true);
      }

      this.setState({
        active_reservation_id: null,
        start_time: start_time,
        end_time: end_time,
        reservation_email: store.getState().auth.email,
        company: store.getState().auth.company,
        area: null,
        activity: null,
        trade: store.getState().auth.trade,
      }, () => this._clearRRule());

      this._getPreviousReservationContact();
    }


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
    ////
  }

  _getPreviousReservationContact() {
    fetch(global.API_URI + '/users/' + store.getState().auth.user_id + '/reservations/?building_id=' + this.state.building.id, {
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
      }else if (response.status === 200){
        response.json().then(data => {
          // console.log(data);
          last_reservation = data[0];
          this.setState({contact_name: last_reservation.contact_name, contact_phone_number: last_reservation.contact_phone_number});
        });
      }else{
        // console.log('Problem when getting user reservations.')
      }

    });
  }

  _validateEmailList(email_list){
    const email_pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    email_list = email_list.split(",");

    let invalid_emails = [];

    _.map(email_list, (email)=>{
      if(!email_pattern.test(email)){
        console.log(`Invalid email: ${email}`);
        invalid_emails.push(email);
      }
    });

    return invalid_emails;

  }

  _getApprovalDetailsUI(){
    return(
      <View>

        <View style={{flex: 1, marginBottom: 10}}>
          <Text style={styles.textLabel}>TO</Text>
          <TextInput
            style={styles.textInput}
            value={this.state.reservation_email}
            keyboardType='email-address'
            editable={false}
          />
        </View>

        {this.state.show_cc_input ?
          <View style={{flex: 1, marginBottom: 10}}>
            <Text style={styles.textLabel}>CC</Text>
            <TextInput
              style={styles.textInput}
              onChangeText={(value) => {
                value = value.replace(/\s/g,'');
                const errors = this._validateEmailList(value);
                this.state.approval_details.cc_to = value;
                this.setState({approval_details: this.state.approval_details, cc_errors: errors});
              } }
              value={this.state.approval_details.cc_to}
            />
            <Text style={{fontSize: 11, marginTop: 5}}>Separate each email with a comma.</Text>
            {!_.isEmpty(this.state.cc_errors) ? <Text style={{fontSize: 11, color: 'red', marginTop: 3}}>{this.state.cc_errors.toString()} is invalid.</Text> :null}
          </View>
        :null}

        {this.state.show_bcc_input ?
          <View style={{flex: 1, marginBottom: 10}}>
            <Text style={styles.textLabel}>BCC</Text>
            <TextInput
              style={styles.textInput}
              onChangeText={(value) => {
                value = value.replace(/\s/g,'');
                const errors = this._validateEmailList(value);
                this.state.approval_details.bcc_to = value;
                this.setState({approval_details: this.state.approval_details, bcc_errors: errors});
              } }
              value={this.state.approval_details.bcc_to}
            />
            <Text style={{fontSize: 11, marginTop: 5}}>Separate each email with a comma.</Text>
            {!_.isEmpty(this.state.bcc_errors) ? <Text style={{fontSize: 11, color: 'red', marginTop: 3}}>{this.state.bcc_errors.toString()} is invalid.</Text> :null}
          </View>
        :null}

        <View style={{flex: 1, flexDirection: "row", justifyContent: "flex-start"}}>
          { !this.state.show_cc_input ?
          <Button
            title="CC"
            type="outline"
            titleStyle={{fontSize: 14}}
            buttonStyle={{width: 60}}
            onPress={() => this.setState({show_cc_input: true})}
          />
          :null}

          { !this.state.show_bcc_input ?
          <Button
            title="BCC"
            type="outline"
            titleStyle={{fontSize: 14}}
            buttonStyle={{width: 75}}
            onPress={() => this.setState({show_bcc_input: true})}
          />
          :null}
        </View>

        <View style={{flex: 1, marginTop: 10, marginBottom: 10}}>
          <Text style={styles.textLabel}>NOTE</Text>
          <TextInput
            style={[styles.textInput, {height: 150}]}
            multiline = {true}
            numberOfLines = {10}
            onChangeText={(value) => {
              this.state.approval_details.note = value;
              this.setState({approval_details: this.state.approval_details});
            }}
            value={this.state.approval_details.note}
          />
        </View>

      </View>
    );
  }

  render(){
    const colorScheme = Appearance.getColorScheme();


    if (this.state.completed_request && _.isEmpty(this.state.approval_status)){
      // The completed request confirmation.
      return(
        <View style={{flex: 1, flexDirection: 'column', justifyContent: 'center'}}>
          <ScrollView style={{backgroundColor: '#fff', padding: 20}}>

            <Text style={{flex: 2, marginTop: 10, marginBottom: 20, fontSize: 20, fontWeight: '700' }}>
            { this.state.active_reservation_id ?
              i18n.t('TEXT_reservation_approval_instruction')
              : i18n.t('TEXT_reservation_submitted') }
            </Text>

            <View style={{flex: 5, borderWidth: 1, borderColor: '#cacaca', backgroundColor: '#f6f6f6', paddingTop: 10, marginTop: 0}}>
              <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between', height: 40}}>
                <Text style={{fontSize: 24, fontWeight: '300', color: '#070707', paddingLeft: 10, paddingBottom: 10}}>{moment(this.state.start_time).format('MMMM Do')}</Text>
                <Text style={{fontSize: 18, fontWeight: '600', marginRight: 10, marginTop: 5}}>{ this.state.status == 'approved' ? i18n.t('TEXT_approved_capitalized') : i18n.t('TEXT_pending_capitalized') }</Text>
              </View>

              <View style={{flex: 2, borderTopWidth: 1, borderColor: '#cacaca', padding: 10}}>
                <Text style={{fontSize: 24, fontWeight: '700' }}>{this.state.building_resource.name}</Text>
                <Text style={{fontSize: 14, fontWeight: '600', color: '#43515C'}}>{moment(this.state.start_time).format('hh:mma') + "-" + moment(this.state.end_time).format('Do hh:mma')}</Text>
                {this.state.is_recurring ?
                  <Text style={{fontSize: 14, fontWeight: '300', color: '#43515C'}}>Repeats {this.state.rrule_text}</Text>
                : null }
                <View style={{flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'flex-end'}}>
                  <Text style={{fontSize: 18, fontWeight: '500', marginTop: 10}}>{this.state.company}</Text>
                  {this.state.contact_phone_number ?
                    <TouchableOpacity onPress={() => Communications.phonecall(this.state.contact_phone_number, true) }>
                      <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
                        <Text> - Contact: </Text><Text style={{color: 'blue', textDecorationLine: "underline", textDecorationStyle: "solid", textDecorationColor: "blue"}}>{this.state.contact_name}</Text>
                      </View>
                    </TouchableOpacity>
                  : null}
                </View>
                <Text style={{fontSize: 14, color: '#777', marginTop: 2}}>{this.state.trade}</Text>

                <Text style={{fontSize: 18, fontWeight: '300', color: '#43515C', marginTop: 10}}>{this.state.area ? `${this.state.area} - ` : null}{this.state.activity}</Text>
              </View>
            </View>

            { this.state.active_reservation_id ?
              <View style={{marginTop: 30}}>

                <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between'}}>
                  {!this.state.is_hoist_admin ?
                  <View style={{flex: 1}}>
                    <Button
                      raised
                      buttonStyle={{backgroundColor: 'red'}}
                      containerStyle={{marginRight: 5}}
                      underlayColor='#7d0000'
                      title={i18n.t('BUTTON_delete')}
                      onPress={() => {
                        Alert.alert(
                          'Are you sure you want to delete this reservation?',
                          null,
                          [
                            {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
                            {text: 'Delete', onPress: () => { this._sendReservation('DELETE', 'declined') }, style: 'destructive'},
                          ]
                        )
                      }
                    } />
                  </View>
                  : null }
                  <View style={{flex: 1}}>
                    <Button
                      raised
                      buttonStyle={{backgroundColor: '#888'}}
                      containerStyle={{marginLeft: 5}}
                      underlayColor='#888'
                      title={i18n.t('BUTTON_revise')}
                      onPress={() => {
                          if(this.state.recurring_rules){
                            Alert.alert(
                              "Repeating Reservation",
                              "Do you want to change just this reservation or all?",
                              [
                                {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
                                {text: "Just this reservation", onPress: () => this.setState({completed_request: false, overwrite_recurring_date: this.state.start_time, overwrite_recurring_rules: this.state.recurring_rules}, () => this._clearRRule() ) },
                                {text: "All reservations", onPress: () => this.setState({completed_request: false}) },
                              ]
                            )
                          }else{
                            this.setState({completed_request: false});
                          }
                        }
                      } />
                  </View>
                </View>

                { this.state.is_hoist_admin ?
                  <View style={{flex: 2, flexDirection: 'row', justifyContent: 'space-between', marginTop: 20}}>
                    <View style={{flex: 1}}>
                      <Button
                        raised
                        buttonStyle={{backgroundColor: 'red'}}
                        containerStyle={{marginRight: 5}}
                        underlayColor='#7d0000'
                        title={this.state.is_hoist_admin ? i18n.t('BUTTON_decline') : i18n.t('BUTTON_delete')}
                        onPress={() => this.setState({approval_status: 'decline'}) } />
                    </View>
                    <View style={{flex: 1}}>
                      <Button
                        raised
                        buttonStyle={{backgroundColor: '#227B2D'}}
                        containerStyle={{marginLeft: 5}}
                        underlayColor='#015826'
                        title={i18n.t('BUTTON_approve')}
                        onPress={() => this._sendReservation('PATCH', 'approved') } />
                      </View>
                  </View>
                : null }

              </View>
              :
              <View style={{flex: 2, marginTop: 40, marginBottom: 200}}>
                <View style={{flex: 2, marginBottom: 20}}>
                  <Text style={{fontSize: 20, fontWeight: '300' }}>{i18n.t('TEXT_reservation_submitted_body')}</Text>
                </View>
                <Button
                  raised
                  buttonStyle={{backgroundColor: '#039BE5'}}
                  title={i18n.t('BUTTON_make_another_reservation')}
                  onPress={() => this.setState({
                    completed_request: false,
                    start_time: new Date().setHours(7,0,0),
                    end_time: new Date().setHours(8,0,0),
                    reservation_email: store.getState().auth.email,
                    company: store.getState().auth.company,
                    area: null,
                    activity: null,
                    trade: store.getState().auth.trade,
                  })
                } />
              </View>
            }

          </ScrollView>
        </View>
      );

    }else if(this.state.approval_status){
      return (
        <View style={{flex: 1, backgroundColor: '#fff', padding: 20, paddingBottom: 300}}>

          <View style={{flex: 1, flexDirection: "row", justifyContent: "space-between"}}>
            <Button
              style={{width: 75}}
              containerStyle={{paddingHorizontal: 0}}
              type="outline"
              title= "Back"
              onPress={() => this.setState({approval_status: null})}
             />

            <Text style={{width: 250, marginTop: 10, fontSize: 20, fontWeight: '700', textAlign: "right" }}>Confirm {_.capitalize(this.state.approval_status)}d</Text>
          </View>

          {this._getApprovalDetailsUI()}

          <Button
            raised
            containerStyle={{marginTop: 25}}
            buttonStyle={ [{backgroundColor: 'red'}, this.state.approval_status == 'approve' && {backgroundColor: '#227B2D'}]}
            title={_.capitalize(this.state.approval_status) + " and Send Email"}
            onPress={() => {
                if(this.state.approval_status == 'revise')
                  this._sendReservation('PATCH', 'approved');
                else
                  this._sendReservation('DELETE', 'declined');
              }
            }
           />

        </View>
      );
    }else{
      // The Form
      return (
        <View style={{flex: 1, backgroundColor: '#fff', padding: 20, paddingBottom: 300}}>

          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>{i18n.t('LABEL_make_reservation_for')}</Text>
            {Platform.OS === 'ios' ?
              <TouchableOpacity onPress={() => this.setState({resourceModalVisible: true})}>
                <Text style={[styles.textInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{this.state.building_resource.name}</Text>
              </TouchableOpacity>
            : this._renderResourcePicker()
            }
          </View>

          <Modal
          animationType="slide"
          transparent
          visible={this.state.resourceModalVisible}
          onRequestClose={() => {alert("Modal has been closed.")}}
          >
            <TouchableOpacity style={{flex: 5}} onPress={() => this.setState({resourceModalVisible: false})}></TouchableOpacity>
            <View style={{backgroundColor: '#ccc', flex: 2}}>
              {this._renderResourcePicker()}
            </View>
          </Modal>

          <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-around'}}>
            <View style={{flex: 1}}>
              <Text style={styles.textLabel}>{i18n.t('LABEL_date_and_start_time')}</Text>
              <TouchableOpacity onPress={() => {this.setState({isStartTimePickerVisible: true});}  }>
                <Text style={[styles.DateTimePickerInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{moment(this.state.start_time).format('MM/DD hh:mma')}</Text>
              </TouchableOpacity>
              <DateTimePicker
                isVisible={this.state.isStartTimePickerVisible}
                isDarkModeEnabled={colorScheme === 'dark'}
                onConfirm={(value) => {
                    var end_time_value = _.clone(value);
                    let recurring_until_date = this.state.recurring_until_date;
                    if (this.state.is_recurring && moment(this.state.start_time).add(7, 'days') >= moment(recurring_until_date))
                      recurring_until_date = moment(this.state.start_time).add(7, 'days').toDate();
                    this.setState({isStartTimePickerVisible: false, start_time: moment(value).toISOString(true), end_time: end_time_value.setHours(end_time_value.getHours() + 1), recurring_until_date: recurring_until_date });
                  }
                }
                onCancel={() => this.setState({isStartTimePickerVisible: false})}
                date={ new Date(this.state.start_time) }
                mode='datetime'
                minuteInterval={15}
                is24Hour={false}
              />
            </View>

            <View style={{flex: 1}}>
              <Text style={styles.textLabel}>{i18n.t('LABEL_end_time')}</Text>
              <TouchableOpacity onPress={() => {this.setState({isEndTimePickerVisible: true});}  }>
                <Text style={[styles.DateTimePickerInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{moment(this.state.end_time).format('MM/DD hh:mma')}</Text>
              </TouchableOpacity>
              <DateTimePicker
                isVisible={this.state.isEndTimePickerVisible}
                onConfirm={(value) => this.setState({isEndTimePickerVisible: false, end_time: moment(value).toISOString(true)})}
                onCancel={() => this.setState({isEndTimePickerVisible: false})}
                date={ new Date(this.state.end_time) }
                mode='datetime'
                isDarkModeEnabled={colorScheme === 'dark'}
                minuteInterval={15}
                is24Hour={false}
              />
            </View>
          </View>

          { this.state.building.recurring_reservations_enabled || this.state.recurring_rules ?
          <View style={{flex: 1, marginVertical: 5}}>
            <CheckBox
              title='Repeats?'
              checked={this.state.is_recurring}
              onPress={ () => this.setState({is_recurring: !this.state.is_recurring}, () => { if(!this.state.is_recurring){this._clearRRule()} } )}
              style={{marginTop: 5, marginHorizontal: -5, paddingHorizontal: 0}}
            />
          </View>
          : null}

          { this.state.is_recurring ?
            <View style={{flex: 1, backgroundColor: '#fbfdff', borderWidth: 1, borderColor: '#bcddff', padding: 10}}>
              <View style={{flex: 1, flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginBottom: 10}}>
                <Text style={{marginHorizontal: 4, fontSize: 18}}>Every</Text>
                <TextInput
                  style={[styles.textInput, {width: 60, marginHorizontal: 5, textAlign: 'right'}]}
                  value={this.state.recurring_interval.toString()}
                  onChangeText={(value) => this.setState({recurring_interval: value}) }
                />
                <Text style={{marginHorizontal: 4, fontSize: 18}}>Weeks on:</Text>
              </View>
              <ButtonGroup
                onPress={(selected_index) => {
                  if(_.includes(this.state.recurring_byweekday_indexes, selected_index))
                    _.pull(this.state.recurring_byweekday_indexes, selected_index)
                  else
                    this.state.recurring_byweekday_indexes.push(selected_index);

                  this.setState({recurring_byweekday_indexes: this.state.recurring_byweekday_indexes});
                 }}
                selectedIndexes={this.state.recurring_byweekday_indexes}
                buttons={['M','T','W','T','F','S','S']}
                containerStyle={{height: 40}}
              />
              <View style={{marginVertical: 10}}>
                <Text style={styles.textLabel}>Repeat Until</Text>
                <TouchableOpacity onPress={() => {this.setState({isRecurringUntilPickerVisible: true});}  }>
                  <Text style={[styles.DateTimePickerInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{moment(this.state.recurring_until_date).format('MM/DD/YYYY')}</Text>
                </TouchableOpacity>
                <Text style={{fontSize: 11}}>No events will appear after this date.</Text>
                <DateTimePicker
                  isVisible={this.state.isRecurringUntilPickerVisible}
                  onConfirm={(value) => this.setState({isRecurringUntilPickerVisible: false, recurring_until_date: value})}
                  onCancel={() => this.setState({isRecurringUntilPickerVisible: false})}
                  date={ new Date(this.state.recurring_until_date) }
                  minimumDate={ moment(this.state.start_time).add(7, 'days').toDate() }
                  maximumDate={ moment().add(90, 'days').toDate() }
                  mode='date'
                  isDarkModeEnabled={colorScheme === 'dark'}
                />
              </View>
            </View>
          : null }


          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>{i18n.t('email_address_label')}</Text>
            <TextInput
              style={styles.textInput}
              onChangeText={(value) => this.setState({reservation_email: value})}
              value={this.state.reservation_email}
              keyboardType='email-address'
            />
          </View>


          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>{i18n.t('LABEL_company')}</Text>
            <TextInput
              style={styles.textInput}
              onChangeText={(value) => this.setState({company: value})}
              value={this.state.company}
            />
          </View>

          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>{i18n.t('LABEL_area')}</Text>
            {Platform.OS === 'ios' ?
              <TouchableOpacity onPress={() => this.setState({floorModalVisible: true})}>
                <Text style={[styles.textInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{this.state.area}</Text>
              </TouchableOpacity>
              :
              <View>{this._getFloorPicker()}</View>
            }
          </View>

          <Modal
          animationType="slide"
          transparent
          visible={this.state.floorModalVisible}
          onRequestClose={() => {alert("Modal has been closed.")}}
          >
            <TouchableOpacity style={{flex: 2}} onPress={() => this.setState({floorModalVisible: false})}></TouchableOpacity>
            <View style={{backgroundColor: '#ccc', flex: 1}}>
              <View style={{backgroundColor: '#ddd', borderTopWidth: 1, borderColor: '#aaa'}}>
                <Button buttonStyle={{backgroundColor: 'transparent'}} textStyle={{color: '#2b7fad'}} title='Select' onPress={() => this.setState({floorModalVisible: false})} />
              </View>
              {this._getFloorPicker()}
            </View>
          </Modal>


          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>{i18n.t('LABEL_activity')}</Text>
            <TextInput
              multiline={true}
              numberOfLines={4}
              style={[styles.textInput, {height: 50}]}
              onChangeText={(value) => this.setState({activity: value})}
              value={this.state.activity}
            />
          </View>


          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>{i18n.t('trade_label')}</Text>
            {Platform.OS === 'ios' ?
              <TouchableOpacity onPress={() => this.setState({tradeModalVisible: true})}>
                <Text style={[styles.textInput, {paddingTop: 15, paddingLeft: 10, paddingRight: 10}]}>{this.state.trade}</Text>
              </TouchableOpacity>
            : this._renderTradePicker()
            }
          </View>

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

          <Text style={{marginTop: 20, marginBottom: -8, fontSize: 16}}>Jobsite Contact (Optional)</Text>

          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>NAME</Text>
            <TextInput
              style={styles.textInput}
              onChangeText={(value) => this.setState({contact_name: value})}
              value={this.state.contact_name}
            />
          </View>


          <View style={{flex: 1}}>
            <Text style={styles.textLabel}>PHONE NUMBER</Text>
            <TextInput
              style={styles.textInput}
              onChangeText={(value) => this.setState({contact_phone_number: value.replace(/[^\d]/g, '')})}
              value={this.state.contact_phone_number}
              keyboardType="phone-pad"
            />
          </View>

          { this.state.active_reservation_id && this.state.is_hoist_admin ?
            <View style={{marginTop: 20}}>
              <Text style={{marginTop: 10, fontSize: 20, fontWeight: '700'}}>(Admin only) Email to creator</Text>
              {this._getApprovalDetailsUI()}
            </View>
          : null }

          { this.state.active_reservation_id ?
            <View style={{flex: 2, flexDirection: 'row', justifyContent: 'space-between', marginTop: 20}}>

              <View style={{flex: 1}}>
                <Button
                  raised
                  buttonStyle={{backgroundColor: 'red'}}
                  underlayColor='#7d0000'
                  title={i18n.t('BUTTON_delete')}
                  onPress={() => {
                    Alert.alert(
                      'Are you sure you want to delete this reservation?',
                      null,
                      [
                        {text: i18n.t('TEXT_cancel'), onPress: () => {return false}, style: 'cancel'},
                        {text: 'Delete', onPress: () => { this._sendReservation('DELETE', 'declined') }, style: 'destructive'},
                      ]
                    )

                  }
                 } />
              </View>

              <View style={{flex: 1}}>
                <Button
                  raised
                  buttonStyle={{backgroundColor: '#227B2D'}}
                  underlayColor='#015826'
                  title={i18n.t('BUTTON_revise')}
                  onPress={() => {
                    let status = this.state.status;
                    if (this.state.is_hoist_admin)
                      status = 'approved';
                    this._sendReservation('PATCH', status);
                  } } />
              </View>

            </View>
            :
            <View style={{flex: 1, marginTop: 30}}>
              <Button
                disabled={this.state.isRerservationSubmissionBtnDisabled}
                raised
                buttonStyle={{backgroundColor: '#039BE5'}}
                title={i18n.t('BUTTON_send_reservation')}
                onPress={() => this._sendReservation('POST', 'pending') } />

                {this.state.isRerservationSubmissionBtnDisabled ?
                  <ActivityIndicator
                    style={{ height: 80 }}
                    size="large"
                  />
                  : null
                }

            </View>
          }

        </View>
      );
    }
  }

  _clearRRule(){
    this.setState({
      is_recurring: false,
      recurring_rules: null,
      recurring_interval: 1,
      rrule_exdate: null,
      recurring_byweekday_indexes: [],
      recurring_until_date: moment(this.state.start_time).add(7, 'days').toDate(),
      rrule_text: null,
    })
  }

  _parseRRule(recurring_rules){
    const rruleset = rrulestr(recurring_rules, { forceset: true });
    let rrule = {
      ...rruleset._rrule[0].options,
      exdates: rruleset.exdates
    }
    return rrule;
  }

  _generateRRule(){

    var weekday_map = [
      RRule.MO,
      RRule.TU,
      RRule.WE,
      RRule.TH,
      RRule.FR,
      RRule.SA,
      RRule.SU
    ];

    const byweekday = _.map(this.state.recurring_byweekday_indexes, (index) => {
      return weekday_map[index];
    });

    const rruleSet = new RRuleSet();
    rruleSet.rrule(new RRule({
      freq: RRule.WEEKLY,
      interval: parseInt(this.state.recurring_interval) || 1,
      dtstart: moment.utc(this.state.start_time, 'YYYY-MM-DD LT').toDate(),
      until: moment.utc(this.state.recurring_until_date, 'YYYY-MM-DD LT').set({ 'hour': 23, 'minute': 59, 'second': 59 }).toDate(),
      byweekday: byweekday,
      tzid: this.state.building.time_zone
    }));

    return rruleSet;
  }

  _sendReservation(method, status){

    if (!this.state.start_time || !this.state.end_time)
    {
        alert(i18n.t('ALERT_start_and_end_times_required'));
        return false;
    }

    if (moment(this.state.start_time, 'MM/DD hh:mma').diff(moment(), 'days') > 360 || moment(this.state.end_time, 'MM/DD hh:mma').diff(moment(), 'days') > 360)
    {
        alert(i18n.t('ALERT_reservation_day_to_far_out'));
        return false;
    }

    if (moment(this.state.start_time, 'MM/DD hh:mma') >= moment(this.state.end_time, 'MM/DD hh:mma'))
    {
        alert(i18n.t('ALERT_end_time_must_be_after_start_time'));
        return false;
    }

    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (!this.state.reservation_email || !re.test(this.state.reservation_email))
    {
        alert(i18n.t('valid_email_alert'));
        return false;
    }

    if (!this.state.company)
    {
        alert(i18n.t('ALERT_company_required'));
        return false;
    }

    if (!this.state.area)
    {
        alert(i18n.t('ALERT_area_is_required'));
        return false;
    }

    if (!this.state.activity)
    {
        alert(i18n.t('ALERT_activity_is_required'));
        return false;
    }

    if (!this.state.trade)
    {
        alert(i18n.t('ALERT_trade_is_required'));
        return false;
    }

    if (!_.isEmpty(this.state.approval_details)){
      if( !_.isEmpty(this.state.approval_details.cc_to) && !_.isEmpty(this._validateEmailList(this.state.approval_details.cc_to)) ){
        alert("CC Email(s) Invalid", "Check that they are written correctly.");
        return false;
      }

      if( !_.isEmpty(this.state.approval_details.bcc_to) && !_.isEmpty(this._validateEmailList(this.state.approval_details.bcc_to)) ){
        alert("BCC Email(s) Invalid", "Check that they are written correctly.");
        return false;
      }
    }


    let approved_at = null;
    let approved_by_id = null;
    let url = global.API_URI + '/reservations/';
    if((status == 'approved' || status == 'declined') && this.state.is_hoist_admin){
      approved_at = moment();
      approved_by_id = store.getState().auth.user_id;
    }

    if(method != 'POST' && !this.state.overwrite_recurring_date){
      url += this.state.active_reservation_id;
    }

    let reservation = {
      status: status,
      approved_at: approved_at,
      approved_by_id: approved_by_id,
      start_time: moment(this.state.start_time).format(),
      end_time: moment(this.state.end_time).format(),
      email: this.state.reservation_email,
      area: this.state.area,
      activity: this.state.activity,
      company_name: this.state.company,
      trade: this.state.trade,
      resource_id: this.state.building_resource.id,
      resource_type: this.state.resource_type,
      contact_name: this.state.contact_name,
      contact_phone_number: this.state.contact_phone_number,
      recurring_rules: null
    };

    let overwrite_reservation = null;
    if(this.state.overwrite_recurring_date){ // If we're overwriting an instance of a recurring reservation.
      method = 'POST';
      let overwrite_recurring_rules = rrulestr(this.state.overwrite_recurring_rules, {forceset: true});
      overwrite_recurring_rules.exdate(moment.utc(this.props.screenProps.active_reservation.start_time, 'YYYY-MM-DD LT').toDate());
      overwrite_reservation = {
        id: this.state.active_reservation_id,
        recurring_rules: overwrite_recurring_rules.toString()
      };
    }

    // If it's a recurring reservation
    if(this.state.is_recurring)
      reservation.recurring_rules = this._generateRRule().toString();

    this.setState({isRerservationSubmissionBtnDisabled: true});
    fetch(url, {
      method: method,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      },
      body: JSON.stringify({
        reservation: reservation,
        overwrite_reservation: overwrite_reservation,
        approval_details: this.state.approval_details
      })
    }).then((response) => {
      if (response.status === 404) {
        // do nothing
      }else if (response.status === 302) {
        // There's a confict
        Alert.alert(i18n.t('ALERT_scheduling_conflict_title'), i18n.t('ALERT_scheduling_conflict_body'));
      }else if (response.status === 204){
        this.props._showReservationAgenda();
      }else if (response.status === 201){
        response.json().then(data => {
          if(data.recurring_rules){
            rrule_text = rrulestr(data.recurring_rules, {forceset: true})._rrule[0].toText()
          }else{
            rrule_text = null;
          }
          this.setState({completed_request: true, status: data.status, rrule_text: rrule_text}); // Set the status again here in case the server changed it.
        });
      }else if (response.status === 500){
        Alert.alert("Something went wrong", "Contact the hoist administrator to schedule this reservation.")
      }else{
        this.props._showReservationAgenda();
      }

      this.setState({isRerservationSubmissionBtnDisabled: false});
    });


  }

  _renderResourcePicker(){

    const picker_items = _.map(this.state.reservation_enabled_resources, (resource, index) => {
      return (
        <Picker.Item label={resource.name} key={index} value={resource.name} />
      )
    });

    return(
      <Picker
        selectedValue={this.state.building_resource.name}
        onValueChange={(item) => {
            // We need to find the resource here by name so the picker stays set to the right value.
            // In this case, item is just the resource's name.
            let building_resource = _.find(this.state.reservation_enabled_resources, {'name': item});
            this.setState({building_resource: building_resource, resource_type: building_resource.resource_type});
          }
        }>
        {Platform.OS === 'android' ? <Picker.Item label='Choose a resource.' value={null} /> : null}
        {picker_items}
      </Picker>
    );

  }

  _renderTradePicker(){

    return(
      <Picker
        selectedValue={this.state.trade}
        onValueChange={(item) => this.setState({trade: item})}>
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

  _getFloorPicker(){

    let floors = _.find(store.getState().buildings, {id: this.state.building_resource.building_id}).floors;
    let floors_list = [];

    floors_list.push(<Picker.Item key='site'  label='Site' value='Site' />);

    floors.map((floor) => {
      floors_list.push(<Picker.Item key={floor.id}  label={`${floor.name}`} value={floor.short_code} />);
    });

    if (Platform.OS === 'android'){
      floors_list.unshift(<Picker.Item key={0}  label='Choose a floor' value={null} />);
    }

    return (
      <Picker
        selectedValue={this.state.area || 0}
        onValueChange={(itemValue, itemIndex) => this.setState({area: itemValue})}>
        {floors_list}
      </Picker>
    );

  }

}

const styles = {
  listItemContainer: {
    paddingTop: 14,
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
    paddingHorizontal: 10,
    borderColor: '#ccc',
    color: '#444',
    borderWidth: Platform.OS === 'ios' ? 1 : 0
  }
}
