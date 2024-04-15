import React, { Component } from 'react';
import { View, Text, TextInput, FlatList, ActivityIndicator, TouchableHighlight, AsyncStorage, Keyboard, Platform, Alert} from 'react-native';
import Constants from 'expo-constants';
import * as Segment from 'expo-analytics-segment';
import { ListItem } from "react-native-elements";
import Button from 'react-native-button';
import { Entypo } from '@expo/vector-icons';
import * as Sentry from 'sentry-expo';
import i18n from 'i18n-js';


export default class BuildingsListScreen extends React.Component {
  static navigationOptions = ({ navigation }) => ({
    title: i18n.t('NAVIGATION_TITLE_projects'),
    headerRight:  <TouchableHighlight underlayColor="transparent" onPress={() => navigation.navigate('Settings')}><Entypo style={{marginRight: 20}} size={20} name='cog' color='#9B9B9B' /></TouchableHighlight>,
    headerStyle: {
      backgroundColor: '#fff'
    },
    safeAreaInsets: { top: 30 }
  });


  constructor(props) {
    super(props);
    this.state = {
      buildings: null,
      email: null,
      auth_token: null,
      error: null,
      access_code: null
    };
  }

  componentDidMount() {
    Segment.identifyWithTraits(store.getState().auth.user_id.toString(), {
      "email": store.getState().auth.email
    });

    this.props.navigation.addListener(
      'willFocus',
      () => {
        this.setState({email: global.EMAIL, auth_token: global.AUTH_TOKEN}, ()=> this.fetchData());
        Keyboard.dismiss();
      }
    );
  }

  componentWillUnmount() {
  }

  buildingCodeChanged(value) {
    // console.log('Building Code:')
    // console.log(value);
    this.setState({access_code: value.trim()});
  }

  onAddProjectSubmit(){
    // console.log('Add the project with code: ' + this.state.access_code);

    if (this.state.access_code == '' || this.state.access_code === null) {
      alert(i18n.t('ERROR_access_code_blank'));
      return false;
    }

    fetch(global.API_URI + '/link_building', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      },
      body: JSON.stringify({
        utf8: "✓",
        access_code: this.state.access_code
      })
    }).then((response) => {
      // console.log(response);
      if (response.status === 401) {
        // console.log('AUTHENTICATION ERROR!!');
        store.dispatch({
          type: 'LOGIN_FAILED'
        });
        this.props.navigation.navigate('AuthTab');
      } else if (response.status === 404){

        alert(i18n.t('ERROR_access_code_no_project'));

      }else if (response.status === 302){

        alert(i18n.t('ERROR_access_code_duplicate_project'));

      } else if (response.status === 200){
        // console.log(response);
        response.json().then(data => {
          // console.log(data);
          Segment.trackWithProperties("Added to project code.", {
            access_code: this.state.access_code
          });
          this.fetchData();
        });
      } else{
        Sentry.setUser({
          email: this.state.email
        })
        Sentry.captureException(new Error('Error when linking a user to a building'));
        this.setState({
          error: i18n.t('ERROR_general')
        });
      }
    });


  }

  fetchData() {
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
        this.props.navigation.navigate('AuthTab');
      } else if (response.status === 200){
        // console.log('SUCCESS!!');
        response.json().then(data => {
          // console.log(data);

          store.dispatch({
            type: 'BUILDINGS_LOADED',
            payload: data
          });

          this.setState({
            buildings: store.getState().buildings
          });

          // console.log(data);
        });
      } else{
        Sentry.setUser({
          email: this.state.email
        })
        Sentry.captureException(new Error('500 on the building list page.'));
        this.setState({
          error: i18n.t('ERROR_general')
        });
      }
    });
  }

  render() {
    const nav = this.props.navigation;
    if (this.state.error){
      return (
        <Text style={{color: '#444', padding: 30, fontSize: 20, marginTop: 30, marginBottom: 20, fontWeight: "200"}}>{this.state.error}</Text>
      )
    } else{
      if(this.state.buildings && this.state.buildings.length != 0){
        return (
          <View style={{flex: 1, flexDirection: 'column', backgroundColor: '#fff'}}>

            <View style={{flexDirection: 'row'}}>
              <TextInput
                style={[styles.textInput, {flex: 6}]}
                onChangeText={this.buildingCodeChanged.bind(this)}
                placeholder={i18n.t('access_code_input_placeholder')}
              />
              <Button
                style={{
                  fontSize: 16,
                  color: '#ffffff',
                  backgroundColor: '#26a69a',
                  padding: 15,
                  flex: 2
                }}
                onPress={this.onAddProjectSubmit.bind(this)}
              >
              {i18n.t('add_project_button')}
              </Button>
            </View>

            <View style={{flex: 1}}>
              <FlatList
                data={this.state.buildings}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                  <ListItem
                  title={item.name}
                  titleStyle = {{fontSize: 16, fontWeight: '400', color: '#000'}}
                  subtitle = {`${item.address_1} ${item.city}, ${item.state}`}
                  subtitleStyle = {{ fontSize: 12, fontWeight: '200' ,color: '#757575' }}
                  style={{borderBottomWidth: 1, borderColor: '#ccc'}}
                  onPress={() => nav.navigate('Hoists', {building: item})}
                  />
                )}
              />
            </View>
          </View>
        );
      }else if (this.state.buildings && this.state.buildings.length == 0){
        return(
          <View style={{padding: 30}}>
            <Text style={{color: '#444', fontSize: 28, marginTop: 30, marginBottom: 20, fontWeight: "200"}}>{i18n.t('access_code_title')}</Text>
            <TextInput
              style={styles.textInput}
              onChangeText={this.buildingCodeChanged.bind(this)}
              placeholder={i18n.t('access_code_input_placeholder')}
            />
            <Button
              style={{
                fontSize: 20,
                color: '#ffffff',
                backgroundColor: '#26a69a',
                padding: 15,
                marginTop: 20
              }}

              onPress={this.onAddProjectSubmit.bind(this)}
            >
            {i18n.t('add_project_button')}
            </Button>
          </View>
        );
      }else{
        return (
          <ActivityIndicator
            style={{ height: 80 }}
            size="large"
          />
        )
      }
    }
  }
}

const styles = {
  textInput: {
    marginTop: -1,
    height: 50,
    paddingLeft: 10,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    color: '#444',
    borderWidth: 1
  }
}
