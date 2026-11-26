import { registerRootComponent } from 'expo';
import { Platform } from 'react-native';

const App = Platform.OS === 'web'
  ? require('./App.web.js').default
  : require('./App.js').default;

registerRootComponent(App);