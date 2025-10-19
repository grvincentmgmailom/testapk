import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from './app/index';

export default function Root() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <App />
    </SafeAreaProvider>
  );
}
