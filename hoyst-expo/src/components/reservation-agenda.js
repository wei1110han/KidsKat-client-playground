import React, { Component } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import _ from 'lodash';
import { Agenda, LocaleConfig } from 'react-native-calendars';
import { SearchBar } from 'react-native-elements';
import moment from 'moment';
import 'moment-timezone';
import i18n from 'i18n-js';
import Communications from 'react-native-communications';
import { rrulestr } from 'rrule';

LocaleConfig.locales['es'] = {
  monthNames: ['Enero','Febrero','Mars','Avril','Mai','Juin','Juillet','Agosto','Septembre','Octobre','Novembre','Décembre'],
  monthNamesShort: ['Enero.','Feb.','Marzo','Abr.','Mayo','Jun','Jul.','Agosto','Set.','Oct.','Nov.','Dic.'],
  dayNames: ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],
  dayNamesShort: ['Dom','Lu','Ma','Mx','Ju','Vi','Sab']
};

LocaleConfig.locales['en'] = {
  monthNames: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  monthNamesShort: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  dayNames: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  dayNamesShort: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
};

export default class ReservationAgenda extends Component {


  constructor(props) {
    super(props);
    this.state = {
      building_resource: this.props.building_resource,
      building_resource_type: this.props.resource_type,
      raw_reservations: this.props.reservations,
      items: null,
      search_term: null,
      marked_dates: null,
      empty_dates: this.getEmptyDays(),
      is_hoist_admin: this.props.is_hoist_admin,
      email: store.getState().auth.email,
      auth_token: store.getState().auth.auth_token,
    };

  }

  componentDidMount(){
    this._refreshReservations();
    this.mounted = true;
    if (i18n.locale.substring(0,2) == 'es')
      LocaleConfig.defaultLocale = 'es';
    else
      LocaleConfig.defaultLocale = 'en';
  }

  componentWillUnmount(){
    this.mounted = false;
  }

  render() {

    return (
      <View style={{flex: 1}}>
        <SearchBar
          lightTheme
          clearIcon
          icon={{ name: 'search' }}
          onChangeText={(value) => {this._search(value)}}
          placeholder='Search by company...' />
        <Agenda
          items={this.state.items || []}
          loadItemsForMonth={ this.loadItems.bind(this) }
          selected={moment().format('YYYY-MM-DD')}
          onDayPress={(day)=>{this.props._setNewReservationDate(day);}}
          renderItem={this.renderItem.bind(this)}
          renderEmptyDate={this.renderEmptyDate.bind(this)}
          renderEmptyData = {() => { return (<View>{ _.isEmpty(this.state.items) && this.state.items != null ? <Text style={{fontSize: 20, fontWeight: '300', color: '#555', padding: 15, paddingTop: 40, textAlign: 'center'}}>No reservations are scheduled.</Text> : <ActivityIndicator style={{ height: 80 }} size="large" /> }</View>);}}
          rowHasChanged={this.rowHasChanged.bind(this)}
          minDate={moment().subtract(10, 'days').format('YYYY-MM-DD')}
          // Maximum date that can be selected, dates after maxDate will be grayed out. Default = undefined
          maxDate={moment().add(360, 'days').format('YYYY-MM-DD')}
          // Max amount of months allowed to scroll to the past. Default = 50
          pastScrollRange={1}
          // Max amount of months allowed to scroll to the future. Default = 50
          futureScrollRange={12}
          // monthFormat={'yyyy'}
          // theme={{calendarBackground: 'red', agendaKnobColor: 'green'}}
          // renderDay={(day, item) => (<Text>{day ? day.day: '9am'}</Text>)}
          markedDates={this.state.marked_dates}
          markingType={'multi-dot'}
        />
      </View>
    );

  }

  _search(search_term){

    if(!this.state.raw_reservations)
      return false;

    let filteredItems = this.state.raw_reservations.filter(function(o) {
      return ['company_name', 'activity'].some(function(e) {
        var res = e.split('.').reduce(function(a, b) {
          if(a) return a[b].toLowerCase();
        }, o);
        if(res) {
          if((res).toString().indexOf(search_term.toLowerCase()) != -1) return true;
        }
      })
    });

    let marked_dates = this._buildMarkedDatesList(filteredItems);
    let empty_dates = this.getEmptyDays();

    filteredItems = this._buildItemList(filteredItems);
    filteredItems = _.merge(filteredItems, empty_dates);

    // console.log(filteredItems);
    setTimeout(() => this.setState({items: filteredItems, marked_dates: marked_dates, search_term: search_term}), 1000 );
  }

  _buildItemList(data){
    let items = _.reduce(data, function(result, value, key) {
      (result[moment(value.start_time).format('YYYY-MM-DD')] || (result[moment(value.start_time).format('YYYY-MM-DD')] = [])).push({
        area: value.area,
        activity: value.activity,
        time_range: `${moment(value.start_time).format('hh:mma')} - ${moment(value.end_time).format('hh:mma')}`,
        start_time: value.start_time,
        end_time: value.end_time,
        created_by_email: value.creator.email,
        created_by_id: value.created_by_id,
        company: value.company_name,
        trade: value.trade,
        contact_name: value.contact_name,
        contact_phone_number: value.contact_phone_number,
        day: moment(value.start_time).format('MMMM Do'),
        status: value.status,
        id: value.id,
        resource_type: value.resource_type,
        resource_id: value.resource_id,
        resource_name: value.resource.name,
        recurring_rules: value.recurring_rules
      });
      return result;
    }, {});

    return items;
  }

  _buildMarkedDatesList(data){
    let marked_dates = _.reduce(data, function(result, value, key) {

      if(!result[moment(value.start_time).format('YYYY-MM-DD')])
        result[moment(value.start_time).format('YYYY-MM-DD')] = {dots: []};

      if(value.status == 'pending' && typeof _.find(result[moment(value.start_time).format('YYYY-MM-DD')].dots, { 'key': 'pending' }) != 'object'  ){
        result[moment(value.start_time).format('YYYY-MM-DD')].dots.push({key: 'pending', color: 'red'});
      }else if(value.status == 'approved' && typeof _.find(result[moment(value.start_time).format('YYYY-MM-DD')].dots, { 'key': 'approved' }) != 'object') {
        result[moment(value.start_time).format('YYYY-MM-DD')].dots.push({key: 'approved', color: 'green', selectedColor: 'white'});
      }
      return result;
    }, {});

    return marked_dates;

  }

  _refreshReservations(){

    let items = this._buildItemList(this.state.raw_reservations);

    let empty_dates = this.state.empty_dates;
    items = _.merge(items, empty_dates);

    let marked_dates = this._buildMarkedDatesList(this.state.raw_reservations);

    this.setState({items: items, marked_dates: marked_dates});
  }

  loadItems(day) {

    if (!this.state.search_term)
      this._refreshReservations();
  }

  renderItem(item) {
    return (
      <View>
        { this.state.building_resource_type == 'Building' ?
          <View style={styles.itemHeader}>
            <Text style={styles.itemHeaderText}>{item.resource_name}</Text>
          </View>
        : null }

        <View style={[styles.item, {height: item.height}]}>

          <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text style={styles.itemTimeRange}>{item.time_range}</Text>
            {!this.state.is_hoist_admin && item.created_by_id != store.getState().auth.user_id ? <Text>{ item.status == 'approved' ? i18n.t('TEXT_approved_capitalized') : i18n.t('TEXT_pending_capitalized') }</Text> : null}
            {this.state.is_hoist_admin || item.created_by_id == store.getState().auth.user_id ?


              <TouchableOpacity onPress={ () => this.props._showReservationForm(item, {resource_type: item.resource_type, id: item.resource_id} )}>
                <Text style={[{textDecorationLine: 'underline', color: 'red', fontWeight: '600'}, item.status === 'approved' ? { color: 'green'} : null ]}>
                  {item.status === 'approved' ? i18n.t('TEXT_approved_capitalized') : i18n.t('TEXT_pending_capitalized')}
                </Text>
              </TouchableOpacity>

              :
              null
            }

          </View>

          <View style={{marginTop: 3}}>
            {item.recurring_rules ? <Text>Repeats {rrulestr(item.recurring_rules, {forceset: true})._rrule[0].toText()}</Text> : null }
          </View>

          <View style={{flexDirection: 'row', justifyContent: 'flex-start', flexWrap: 'wrap'}}>
            <Text style={[styles.itemBody, {fontWeight: '500', marginBottom: 2}]}>{item.company}</Text>
            {item.contact_phone_number ?
              <TouchableOpacity onPress={() => Communications.phonecall(item.contact_phone_number, true) }>
                <View style={{flexDirection: 'row', justifyContent: 'flex-start', marginTop: 12, flexWrap: 'wrap'}}>
                  <Text style={{fontSize: 14}}> - Contact: </Text><Text style={{color: 'blue', textDecorationLine: "underline", textDecorationStyle: "solid", textDecorationColor: "blue", fontSize: 14}}>{item.contact_name}</Text>
                </View>
              </TouchableOpacity>
            : null}
          </View>

          <Text style={styles.itemRequester}>{item.trade}</Text>

          <Text style={styles.itemBody}>{item.area ? `${item.area} - ` : null}{item.activity}</Text>
        </View>
      </View>
    );
  }

  renderEmptyDate() {
    return (
      <View style={styles.emptyDate}><Text style={{color: '#bbb'}}>Nothing Scheduled.</Text></View>
    );
  }

  rowHasChanged(r1, r2) {
    return r1.name !== r2.name;
  }

  timeToString(time) {
    const date = new Date(time);
    return date.toISOString().split('T')[0];
  }

  getEmptyDays() {

    var s = moment().subtract(10, 'days');
    var e = moment().add(360, 'days');;
    var a = [];

    while(s < e) {
        a[s.format('YYYY-MM-DD')] = [];
        s = s.add(1, 'days');
    }

    return a;
};

}


const styles = StyleSheet.create({
  item: {
    backgroundColor: 'white',
    flex: 1,
    borderRadius: 5,
    padding: 10,
    paddingLeft: 20,
    paddingRight: 20,
    marginRight: 10,
    marginTop: 17
  },
  itemHeader: {
    backgroundColor: '#cfcfcf',
    paddingTop: 5,
    paddingBottom: 18,
    paddingLeft: 10,
    paddingRight: 10,
    marginRight: 10,
    marginTop: 27,
    marginBottom: -30,
    borderRadius: 5,
  },
  itemHeaderText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
  itemTimeRange: {
    color: '#43515C',
    fontWeight: '600'
  },
  itemBody: {
    color: '#43515C',
    fontSize: 18,
    marginTop: 8,
    marginBottom: 8
  },
  itemRequester: {
    color: '#888',
    fontSize: 14,
    marginBottom: 5,
  },
  emptyDate: {
    height: 15,
    paddingTop: 50
  }
});
