import React, { Component } from 'react';
import { View, Text, FlatList, ActivityIndicator, AsyncStorage, StatusBar, Linking, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import AppLoading from 'expo-app-loading';
import { List, ListItem, Button } from "react-native-elements";
import { createStore, applyMiddleware } from 'redux';
// import { logger } from 'redux-logger';
import { Provider } from 'react-redux';
import Reducers from './src/reducers/';
import LoginForm from './src/components/screens/LoginForm';
import HoistsListScreen from './src/components/screens/hoists-list-screen';
import BuildingsListScreen from './src/components/screens/buildings-list-screen';
import OperatorWrapperScreen from './src/components/screens/operator-wrapper-screen';
import PassengerWrapperScreen from './src/components/screens/passenger-screen';
import AllReservationsScreen from './src/components/screens/all-reservations-screen';
import CommunicationsListScreen from './src/components/screens/communications-screen';
import SettingsScreen from './src/components/screens/settings-screen';
import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';
import { createBottomTabNavigator } from 'react-navigation-tabs';
import { AppearanceProvider } from 'react-native-appearance';
import * as Sentry from 'sentry-expo';
import * as Segment from 'expo-analytics-segment';
import * as Localization from 'expo-localization';
import i18n from 'i18n-js';
import _ from 'lodash';
import Constants from 'expo-constants';


// Sentry.enableInExpoDevelopment = true; // Only for dev
Sentry.init({
  dsn: 'https://05d78b38460e406daede55e5f262d753@sentry.io/220838',
  enableInExpoDevelopment: false,
  debug: false,
  release: Constants.manifest.revisionId ? Constants.manifest.revisionId : "development"
});

// Initialize some things
StatusBar.setBarStyle('dark-content', true);
store=createStore(Reducers);
// store=createStore(Reducers, applyMiddleware(logger));

const androidWriteKey = "8aceHvp48HXzc3uKzf4UlUu5ygRNtMGy";
const iosWriteKey = "hrRGBRnoY6QBtudZ0ffrbJlIV2vbRBnB";

Segment.initialize({ androidWriteKey, iosWriteKey });

global.API_URI = "http://localhost:3000";
// global.API_URI = "http://10.0.2.2:3000"; // For Android
// global.API_URI = "https://voyager-hoist-staging.herokuapp.com";
// global.API_URI = "https://voyager-hoist-production.herokuapp.com";
// global.API_URI = "https://www.hoystapp.com";

////////




class LoginScreen extends Component {

  static navigationOptions = {
    header: null
  }

  constructor(props) {
    super(props);
    this.state = {
      isReady: false,
      email: null,
      auth_token: null
    }
  }

  componentWillMount() {

    i18n.locale = Localization.locale;
    const deviceLocale = i18n.locale;
    // console.log("Device Locale: " + deviceLocale);

  }

  componentDidMount() {

  }

  _runTokenSignIn (){
    const { navigate } = this.props.navigation;

    fetch(global.API_URI + "/users/sign_in", {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-User-Email': this.state.email,
        'X-User-Token': this.state.auth_token
      }
    }).then((response) => {
      // console.log("Got a response!");
      // console.log(response);
      if (response.status === 401) {
        // Log-in as normal.
      }else if(response.status === 406){
        // console.log("Something's wrong with the response.")
      } else if(response.status === 200) {
        // console.log('SUCCESS!!');
        response.json().then(data => {
          // console.log(data);
          store.dispatch({
            type: 'LOGIN_USER_SUCCESS',
            payload: data
          });

          Segment.identifyWithTraits(store.getState().auth.user_id.toString(), {
            "email": store.getState().auth.email
          });

          navigate('AppTab');

        });
      }
    });
  }



  render() {

    if (this.state.isReady) {
      return (
        <View>
          <LoginForm navigation={this.props.navigation} isNewUser={!this.state.email ? true : false} />
        </View>
      );
    } else{
      return(
        <AppLoading
          startAsync={this._getEmailAndAuthToken.bind(this)}
          onFinish={() => {
            this.setState({ isReady: true });
          }}
          onError={console.warn}
        />
      );
    }

  }

  async _getEmailAndAuthToken() {
    let auth_token = null;
    let email = null;
    email = await AsyncStorage.getItem('Hoist:email');
    auth_token = await AsyncStorage.getItem('Hoist:auth_token');
    // console.log(email + ' ' + auth_token);
    if(email && auth_token){
      global.EMAIL = email;
      global.AUTH_TOKEN = auth_token;
      this.setState({email: email, auth_token: auth_token});
      this._runTokenSignIn();
    }else if(email){
      this.setState({email: email});
    }
  }
}


const AuthNavigator = createStackNavigator({
  Login: {
    path: '/login',
    screen: LoginScreen
  }
}, {
  initialRouteName: 'Login'
});

const AppNavigator = createStackNavigator({
  Buildings: {
    path: '/buildings',
    screen: BuildingsListScreen
  },
  Hoists: {
    path: '/building/:id/hoists',
    screen: HoistsListScreen
  },
  Operator: {
    path: '/building/:id/hoist/:id/operator',
    screen: OperatorWrapperScreen
  },
  Passenger: {
    path: '/building/:id/hoist/:id/passenger',
    screen: PassengerWrapperScreen
  },
  AllReservations: {
    path: 'buildings/:id/reservations',
    screen: AllReservationsScreen
  },
  CommunicationsList: {
    path: '/building/:id/communications',
    screen: CommunicationsListScreen,
  },
  Settings: {
    path: '/settings',
    screen: SettingsScreen
  }
}, {
  initialRouteName: 'Buildings'
});


const TAB_ROUTES = {
  AuthTab: {
    screen: AuthNavigator,
    navigationOptions: { title: 'Auth'}
  },
  AppTab: {
    screen: AppNavigator,
    path: '',
    navigationOptions: { title: 'App' }
  }
};

const TAB_NAVIGATOR_CONFIG = {
  initialRouteName: 'AuthTab',
  backBehavior: 'none',
  swipeEnabled: false,
  tabBarPosition: 'bottom',
  lazy: true,
  animationEnabled: true,
  tabBarOptions: {
    indicatorStyle: { backgroundColor: '#fff' }
  },
  tabBarComponent: () => { return null },
  navigationOptions: {
    tabBarVisible: false
  }
};

// Internationalization

i18n.fallbacks = true;

i18n.translations = {
  en: {
    login_button: 'Login',
    create_account_button: 'Create Account',
    CREATE_ACCOUNT_password_label: 'PASSWORD (Must be at least 6 characters.)',
    user_name_label: 'USER NAME',
    trade_label: 'TRADE',
    forgot_password_button: 'Forgot Password',
    already_have_account_button: 'Already have an account? Login.',
    email_address_label: 'EMAIL ADDRESS',
    password_label: 'PASSWORD',
    valid_email_alert: 'Please enter a valid email address.',
    present_password_alert: 'Please enter a password.',
    valid_password_alert: 'Password must be at least 6 characters.',
    present_user_name_alert: 'Please enter a user name.',
    present_company_alert: 'Please enter your company.',
    present_trade_alert: 'Please enter a trade.',
    registration_failed_message: 'Registration failed.',
    authentication_failed_message: 'Sorry, authentication failed!',
    access_code_title: 'Enter an access code to be added to a project.',
    access_code_input_placeholder: 'Access Code',
    add_project_button: 'Add Project',
    NAVIGATION_TITLE_projects: 'Projects',
    ERROR_access_code_blank: 'Access code can\'t be blank',
    ERROR_access_code_no_project: 'Sorry, there is no project with that code.',
    ERROR_access_code_duplicate_project: 'This project is already in your list.',
    ERROR_general: 'Sorry, we\'ve encountered an error. The team has been notified.',
    ALERT_no_operator: 'There\'s currently no one operating this hoist.',
    opeartor_label: 'Operator',
    no_opeartor_label: 'No Operator',
    average_wait_time_label: 'Avg wait',
    ALERT_cancel_request: 'You must cancel your request before you can make another.',
    NAVIGATION_BACK_hoists: 'Hoists',
    NAVIGATION_BACK_general: 'Back',
    TITLE_request_hoist: 'Request the hoist',
    PLACEHOLDER_current_floor: 'Current Floor',
    PLACEHOLDER_requested_floor: 'Requested Floor',
    BUTTON_send_request: 'Send Request',
    ALERT_request_needs_both: 'This request needs both a current and requested floor.',
    ALERT_request_same_floor: 'Your request can\'t go to the same place.',
    TITLE_request_received: 'Request Received',
    TITLE_on_trip: 'On-Trip',
    BUTTON_passenger_cancel_request: 'Slide left to cancel',
    ACTIONSHEET_TITLE_passenger_cancel_request: 'Are you sure you want to cancel this request?',
    ACTIONSHEET_OPTION_go_back: 'Go Back',
    ACTIONSHEET_OPTION_cancel_request: 'Cancel Request',
    TITLE_passenger_request_completed: 'You\'ve been dropped off on',
    BUTTON_make_another_request: 'Make another request',
    TEXT_cancel: 'Cancel',
    BUTTON_clock_out: 'Clock Out',
    TITLE_no_operator: 'No operator yet.',
    BUTTON_start_operating: 'Start operating this hoist',
    TITLE_opeartor_active: 'Someone else is operating this hoist.',
    BUTTON_take_over_hoist: 'Take over from them.',
    TEXT_log_out: 'Log Out',
    ACTIONSHEET_TITLE_operator_pair_hoist: 'Choose a hoist to pair with.',
    ACTIONSHEET_TITLE_operator_clock_out: 'Are you sure you want to clock out?',
    TEXT_requests: 'Requests',
    TEXT_no_requests: 'No requests',
    TEXT_delete: 'Delete',
    TEXT_edit: 'Edit',
    TEXT_pick_up: 'Pick Up',
    TEXT_drop_off: 'Drop Off',
    TEXT_single: 'Single',
    TEXT_paired: 'Paired',
    TEXT_passengers: 'Passengers',
    TEXT_online: 'Online',
    TEXT_offline: 'Offline',
    TEXT_no_requests_offline: 'This hoist is OFFLINE.',
    ALERT_TITLE_passenger_offline: 'This hoist is offline.',
    ALERT_BODY_passenger_offline: 'Are you sure you want to put your request through?',
    ALERT_TITLE_operator_offline: 'You\'re going offline.',
    ALERT_BODY_operator_offline: 'If you have passengers currently on a trip, they will be marked as dropped off.',
    ALERT_OPTION_operator_stay_online: 'Stay Online',
    ALERT_OPTION_operator_go_offline: 'Go Offline',
    ALERT_TITLE_operator_offline_warning: 'Sorry, you\'re offline.',
    ALERT_BODY_operator_offline_warning:  'You can\'t manage any requests when you\'re offline.',
    ALERT_TITLE_reservation_permission: 'Request Permission',
    ALERT_BODY_reservation_permission: 'To make a reservation, you will need to request permission from the administrator.',
    ALERT_TITLE_reservation_permission_sorry: "Sorry, there isn't an administrator yet.",
    ALERT_BODY_reservation_permission_sorry: 'Ask at the field office to set up an administrator.',
    ALERT_TITLE_reservation_permission_thanks: "Thanks, the administrator has been notified.",
    ALERT_BODY_reservation_permission_thanks: "You'll receive an email when you've been granted permission.",
    BUTTON_send_reservation: 'Send Reservation',
    BUTTON_schedule_reservation: 'Schedule a reservation',
    HEADER_personnel: 'Personnel',
    HEADER_reservations: 'Reservations',
    TEXT_nothing_reserved_today: 'There is nothing reserved for today.',
    LABEL_make_reservation_for: 'MAKE RESERVATION FOR',
    LABEL_date_and_start_time: 'DATE & START TIME',
    LABEL_end_time: 'END TIME',
    LABEL_company: 'COMPANY',
    LABEL_area: 'AREA',
    LABEL_activity: 'ACTIVITY',
    BUTTON_approve: 'Approve',
    BUTTON_decline: 'Decline',
    BUTTON_revise: 'Revise',
    BUTTON_delete: 'Delete',
    ALERT_company_required: 'Company is required.',
    ALERT_start_and_end_times_required: 'Start and end times are required.',
    ALERT_reservation_day_to_far_out: 'Reservation cannot be made more than 360 days from today.',
    ALERT_end_time_must_be_after_start_time: 'End time must be after start time.',
    ALERT_area_is_required: 'Area is required.',
    ALERT_activity_is_required: 'Activity is required.',
    ALERT_trade_is_required: 'Trade is required.',
    ALERT_scheduling_conflict_title: 'Scheduling Conflict',
    ALERT_scheduling_conflict_body: 'Try different start/end times.',
    ALERT_reservation_deleted: 'Reservation Deleted',
    TEXT_select_a_trade: 'Select a trade',
    TEXT_pending_lowercase: 'pending',
    TEXT_pending_capitalized: 'Pending',
    TEXT_approved_lowercase: 'approved',
    TEXT_approved_capitalized: 'Approved',
    TEXT_reservation_approval_instruction: 'Approve or decline this reservation.',
    TEXT_reservation_submitted: 'Your reservation has been submitted.',
    TEXT_reservation_submitted_body: 'We will let you know when it has been approved by the administrator.',
    BUTTON_make_another_reservation: 'Make another Reservation',
  },
  es: {
    login_button: 'Acceso',
    create_account_button: 'Crear Cuenta',
    CREATE_ACCOUNT_password_label: 'CONTRASEÑA (Debe tener un mínimo de 6 caracteres.)',
    user_name_label: 'NOMBRE DE USUARIO',
    trade_label: 'OFICIO',
    forgot_password_button: 'Olvidó la Contraseña',
    already_have_account_button: '¿Ya tienes una cuenta? Acceso',
    email_address_label: 'EMAIL',
    password_label: 'CONTRASEÑA',
    valid_email_alert: 'Introduzca una dirección de correo electrónico válida.',
    present_password_alert: 'Introduzca una contraseña',
    valid_password_alert: 'La contraseña debe ser de al menos 6 caracteres.',
    present_user_name_alert: 'Introduzca un nombre de usuario.',
    present_company_alert: 'Introduzca una empresa.',
    present_trade_alert: 'Introduzca un oficio.',
    registration_failed_message: 'Error de registro.',
    authentication_failed_message: '¡Lo siento, error de autenticación!',
    access_code_title: 'Introduzca un código de acceso para agregarlo a un proyecto.',
    access_code_input_placeholder: 'Código de Acceso',
    add_project_button: 'Añada el Proyecto',
    NAVIGATION_TITLE_projects: 'Proyectos',
    ERROR_access_code_blank: 'Código de acceso no puede estar en blanco.',
    ERROR_access_code_no_project: 'Lo siento, no hay ningún proyecto con ese código.',
    ERROR_access_code_duplicate_project: 'Este proyecto ya está en tu lista.',
    ERROR_general: 'Lo siento, hemos encontrado un error. El equipo ha sido notificado.',
    ALERT_no_operator: 'No hay una operación de esta acensor ahora.',
    opeartor_label: 'Operador',
    no_opeartor_label: 'No Operador',
    average_wait_time_label: 'Promedio de espera',
    ALERT_cancel_request: 'Necesita cancelar su solicitud antes de poder hacer otra.',
    NAVIGATION_BACK_hoists: 'Acensors',
    NAVIGATION_BACK_general: 'Volver',
    TITLE_request_hoist: 'Solicite la acensor',
    PLACEHOLDER_current_floor: 'Piso Actual',
    PLACEHOLDER_requested_floor: 'Piso Solicitado',
    BUTTON_send_request: 'Envíe la solicitud',
    ALERT_request_needs_both: 'Esta solicitud requiere tanto una corriente y pidió el piso.',
    ALERT_request_same_floor: 'Su solicitud no puede ir al mismo lugar.',
    TITLE_request_received: 'Solicitud Recibida',
    TITLE_on_trip: 'En Viaje',
    BUTTON_passenger_cancel_request: 'Deslice a la izquierda para cancelar',
    ACTIONSHEET_TITLE_passenger_cancel_request: '¿Confirma que desea cancelar esta solicitud?',
    ACTIONSHEET_OPTION_go_back: 'Volver',
    ACTIONSHEET_OPTION_cancel_request: 'Cancelar Solicitud',
    TITLE_passenger_request_completed: 'Usted ha sido dejado en',
    BUTTON_make_another_request: 'Hacer otra solicitud',
    TEXT_cancel: 'Cancelar',
    BUTTON_clock_out: 'Fichar',
    TITLE_no_operator: 'No hay operador todavía.',
    BUTTON_start_operating: 'Comenzar a utilizar esta acensor.',
    TITLE_opeartor_active: 'Alguien más está operando este acensor.',
    BUTTON_take_over_hoist: 'Asumir',
    TEXT_log_out: 'Salir',
    ACTIONSHEET_TITLE_operator_pair_hoist: 'Elija una acensor para aparearse con.',
    ACTIONSHEET_TITLE_operator_clock_out: '¿Está seguro de que desea fichar?',
    TEXT_requests: 'Pedidos',
    TEXT_no_requests: 'No pedidos',
    TEXT_delete: 'Borrar',
    TEXT_edit: 'Corregir',
    TEXT_pick_up: 'Recoger',
    TEXT_drop_off: 'Dejar',
    TEXT_single: 'Solo',
    TEXT_paired: 'Par',
    TEXT_passengers: 'Pasajeros',
    TEXT_online: 'Activar',
    TEXT_offline: 'Inhabilitado',
    TEXT_no_requests_offline: 'Esta acensor está INHABILITADO.',
    ALERT_TITLE_passenger_offline: 'La ascensor está inhabilitado',
    ALERT_BODY_passenger_offline: '¿Confirma que desea hacer la solicitud?',
    ALERT_TITLE_operator_offline: 'Te vas a ir sin conexión.',
    ALERT_BODY_operator_offline: 'Si usted tiene pasajeros actualmente en un viaje, que se marcará como dejó.',
    ALERT_OPTION_operator_stay_online: 'Manténgase en línea',
    ALERT_OPTION_operator_go_offline: 'Salir sin conexión',
    ALERT_TITLE_operator_offline_warning: 'Lo siento, estás fuera de línea.',
    ALERT_BODY_operator_offline_warning:  'No puede gestionar ninguna solicitud cuando está desconectado.',
    ALERT_TITLE_reservation_permission: 'Solicitar el permiso',
    ALERT_BODY_reservation_permission: 'Para realizar una reserva, deberá solicitar el permiso del administrador.',
    ALERT_TITLE_reservation_permission_sorry: 'Lo siento, todavía no hay un administrador.',
    ALERT_BODY_reservation_permission_sorry: 'Pregunte en la oficina de campo para establecer un administrador.',
    ALERT_TITLE_reservation_permission_thanks: 'Gracias, el administrador ha sido notificado.',
    ALERT_BODY_reservation_permission_thanks: 'Usted recibirá un correo electrónico cuando se le haya concedido el permiso.',
    BUTTON_send_reservation: 'Enviar Reservación',
    BUTTON_schedule_reservation: 'Programar una reserva',
    HEADER_personnel: 'El Personal',
    HEADER_reservations: 'La Reserva',
    TEXT_nothing_reserved_today: 'Nada reservas.',
    LABEL_make_reservation_for: 'HAGA LA RESERVACION PARA:',
    LABEL_date_and_start_time: 'FECHA Y HORA DE INCIO',
    LABEL_end_time: 'HORA DE FINALIZACIÓN',
    LABEL_company: 'EMPRESA',
    LABEL_area: 'ZONA',
    LABEL_activity: 'ACTIVIDAD',
    BUTTON_approve: 'Aprobar',
    BUTTON_decline: 'Declinar',
    BUTTON_revise: 'Modificar',
    BUTTON_delete: 'Tachar',
    ALERT_company_required: 'Empresa se requiere.',
    ALERT_start_and_end_times_required: 'Se requieren tiempos de inicio y fin.',
    ALERT_reservation_day_to_far_out: 'La reservación no se puede hacer más de 360 días a partir de hoy.',
    ALERT_end_time_must_be_after_start_time: 'El tiempo de finalización debe ser después de la hora de inicio.',
    ALERT_area_is_required: 'Zona se requiere.',
    ALERT_activity_is_required: 'Se requiere actividad.',
    ALERT_trade_is_required: 'Se requiere el oficio.',
    ALERT_scheduling_conflict_title: 'Programación de conflictos',
    ALERT_scheduling_conflict_body: 'Pruebe diferentes tiempos de inicio y fin.',
    ALERT_reservation_deleted: 'Reserva eliminada',
    TEXT_select_a_trade: 'Seleccione un oficio',
    TEXT_pending_lowercase: 'pendiente',
    TEXT_pending_capitalized: 'Pendiente',
    TEXT_approved_lowercase: 'aprobado',
    TEXT_approved_capitalized: 'Aprobado',
    TEXT_reservation_approval_instruction: 'Aprobar o rechazar esta reserva.',
    TEXT_reservation_submitted: 'Su reservación ha sido enviada.',
    TEXT_reservation_submitted_body: 'Le avisaremos cuando haya sido aprobado por el administrador.',
    BUTTON_make_another_reservation: 'Hacer otra reserva',
  },
  ja: {
    login_button: '\'ログイン\'、',
    create_account_button: 'アカウントを作成する\'',
    CREATE_ACCOUNT_password_label: 'パスワード（6文字以上にしてください）',
    user_name_label: 'ユーザー名 \'',
    trade_label: '業種\'',
    forgot_password_button: 'パスワードを忘れた\'',
    already_have_account_button: 'すでにアカウントをお持ちですか？ログイン\'',
    email_address_label: 'メールアドレス\'',
    password_label: '\'パスワード\'、',
    valid_email_alert: '有効なメールアドレスを入力してください\'',
    present_password_alert: 'パスワードを入力してください\'',
    valid_password_alert: 'パスワードは6文字以上にしてください。\'',
    present_user_name_alert: 'ユーザー名を入力してください。\'',
    present_company_alert: '会社名を入力してください。\'',
    present_trade_alert: '業種を入力してください。\'',
    registration_failed_message: '登録に失敗しました。\'',
    authentication_failed_message: '申し訳ありませんが、認証に失敗しました！\'',
    access_code_title: 'プロジェクトに追加するアクセスコードを入力してください。\'',
    access_code_input_placeholder: 'アクセスコード\'',
    add_project_button: 'プロジェクトの追加 \'',
    NAVIGATION_TITLE_projects: 'プロジェクト\',',
    ERROR_access_code_blank: 'アクセスコードが必要です\'',
    ERROR_access_code_no_project: '申し訳ありませんが、そのコードを使用したプロジェクトはありません。\'',
    ERROR_access_code_duplicate_project: 'このプロジェクトはすでにリストにあります。\'',
    ERROR_general: '申し訳ありませんが、エラーが発生しました。チームに通知されました。\'',
    ALERT_no_operator: '現在、このホイストを操作している人は誰もいません。\'',
    opeartor_label: '\'オペレーター\'、',
    no_opeartor_label: 'オペレーターなし\'',
    average_wait_time_label: '平均待機時間\'',
    ALERT_cancel_request: '別のリクエストを行う前に、リクエストをキャンセルする必要があります。',
    NAVIGATION_BACK_hoists: 'ホイスト\'、',
    NAVIGATION_BACK_general: '戻る\'、',
    TITLE_request_hoist: 'ホイストのリクエスト\'',
    PLACEHOLDER_current_floor: '現在の階\'',
    PLACEHOLDER_requested_floor: '目的の階\'',
    BUTTON_send_request: 'リクエストを送信\'',
    ALERT_request_needs_both: 'リクエストには、現在の階と目的の階を入力する必要があります。\'',
    ALERT_request_same_floor: '現在の階と同じ階がリクエストされています。\'',
    TITLE_request_received: 'リクエストを受け取りました',
    TITLE_on_trip: '移動中\'、',
    BUTTON_passenger_cancel_request: 'キャンセルするには左にスライドしてください',
    ACTIONSHEET_TITLE_passenger_cancel_request: 'リクエストをキャンセルしてもよろしいですか？\'',
    ACTIONSHEET_OPTION_go_back: '戻る\'',
    ACTIONSHEET_OPTION_cancel_request: 'リクエストのキャンセル',
    TITLE_passenger_request_completed: 'リクエストが完了',
    BUTTON_make_another_request: '別のリクエストをする',
    TEXT_cancel: 'キャンセル\'、',
    BUTTON_clock_out: '退出\'',
    TITLE_no_operator: 'まだオペレーターはいません\'',
    BUTTON_start_operating: 'ホイストの操作を開始してください\'',
    TITLE_opeartor_active: '他の誰かがホイストを操作しています。\'',
    BUTTON_take_over_hoist: '彼らから引継ぎ。\'',
    TEXT_log_out: 'ログアウト\'',
    ACTIONSHEET_TITLE_operator_pair_hoist: 'ペアリングするホイストを選択してください。\'',
    ACTIONSHEET_TITLE_operator_clock_out: '退出してもよろしいですか？\'',
    TEXT_requests: '\'リクエスト\'、',
    TEXT_no_requests: 'リクエストなし\'',
    TEXT_delete: '削除\'、',
    TEXT_edit: '編集\'、',
    TEXT_pick_up: '乗せる\'',
    TEXT_drop_off: '降ろす\'',
    TEXT_single: 'シングル\'、',
    TEXT_paired: 'ペアリング済み\'、',
    TEXT_passengers: '乗客\'、',
    TEXT_online: '\'オンライン\'、',
    TEXT_offline: '\'オフライン\'、',
    TEXT_no_requests_offline: 'このホイストはオフラインです\'',
    ALERT_TITLE_passenger_offline: 'このホイストはオフラインです。\'',
    ALERT_BODY_passenger_offline: 'リクエストを送信してもよろしいですか？\'',
    ALERT_TITLE_operator_offline: 'オフラインになります。\'',
    ALERT_BODY_operator_offline: '現在移動中の乗客がいる場合、彼らは降車としてマークされます。\'',
    ALERT_OPTION_operator_stay_online: 'オフラインのまま\'',
    ALERT_OPTION_operator_go_offline: 'オフラインにする\'',
    ALERT_TITLE_operator_offline_warning: '申し訳ありませんが、オフラインです。\'',
    ALERT_BODY_operator_offline_warning:  'オフラインのときは、質問を管理することはできません。\'',
    ALERT_TITLE_reservation_permission: '許可を要求する\'',
    ALERT_BODY_reservation_permission: '予約するには、管理者に許可を求める必要があります。\'',
    ALERT_TITLE_reservation_permission_sorry: '申し訳ありませんが、ただ今管理者がいません。',
    ALERT_BODY_reservation_permission_sorry: '管理者を設定するようにフィールドオフィスで依頼してください。\'',
    ALERT_TITLE_reservation_permission_thanks: '管理者に通知されました。\'',
    ALERT_BODY_reservation_permission_thanks: '許可が下りるとメールが届きます。、',
    BUTTON_send_reservation: '予約を送信\'',
    BUTTON_schedule_reservation: '予約をスケジュールする\'',
    HEADER_personnel: '人数\'、',
    HEADER_reservations: '予約\'、',
    TEXT_nothing_reserved_today: '今日の予約はありません。\'',
    LABEL_make_reservation_for: '予約をしてください\'',
    LABEL_date_and_start_time: '日付と開始時間 \'',
    LABEL_end_time: '終了時間\'',
    LABEL_company: '\'会社\'、',
    LABEL_area: '\'範囲\'、',
    LABEL_activity: '\'アクティビティ\'、',
    BUTTON_approve: '承認\'、',
    BUTTON_decline: '拒否\'、',
    BUTTON_revise: '修正\'、',
    BUTTON_delete: '削除\'、',
    ALERT_company_required: '会社名が必要です。\'',
    ALERT_start_and_end_times_required: '開始時間と終了時間が必要です。\'',
    ALERT_reservation_day_to_far_out: '本日から予約はできません。\'',
    ALERT_end_time_must_be_after_start_time: '終了時間は開始時間の後でなければなりません。\'',
    ALERT_area_is_required: 'エリアが必要です。\'',
    ALERT_activity_is_required: 'アクティビティが必要です。\'',
    ALERT_trade_is_required: '業種が必要です。\'',
    ALERT_scheduling_conflict_title: 'スケジュール調整 \'',
    ALERT_scheduling_conflict_body: '異なる開始/終了時間を選んでください。\'',
    ALERT_reservation_deleted: '予約が削除されました\'',
    TEXT_select_a_trade: '業種を選択してください\'',
    TEXT_pending_lowercase: '\'保留中\'、',
    TEXT_pending_capitalized: '\'保留中\'、',
    TEXT_approved_lowercase: '承認済み\'、',
    TEXT_approved_capitalized: '承認済み\'、',
    TEXT_reservation_approval_instruction: 'この予約を承認または拒否します。\'',
    TEXT_reservation_submitted: '予約が送信されました。\'',
    TEXT_reservation_submitted_body: '管理者の承認後、通知します。\'',
    BUTTON_make_another_reservation: '別の予約をする\'',
  }
}

const AllNavigator = createBottomTabNavigator(TAB_ROUTES, TAB_NAVIGATOR_CONFIG)
const AppContainer = createAppContainer(AllNavigator);



export default class App extends Component {

  componentDidMount(){
    if(Platform.OS === 'ios')
      Notifications.setBadgeCountAsync(0);
  }

  render() {

    console.log('here');

    return(
      <Provider store={store}>

        <AppearanceProvider>
          <AppContainer />
        </AppearanceProvider>
      </Provider>
    )
  }

}
