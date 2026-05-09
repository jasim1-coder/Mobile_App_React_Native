import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import store, { persistor } from './src/store';
import { PersistGate } from 'redux-persist/integration/react';
import AppNavigator from './src/navigation/AppNavigator';
import Toast from './src/components/Toast';
import LoadingSpinner from './src/components/LoadingSpinner';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingSpinner message="Rehydrating your experience..." />} persistor={persistor}>
        <NavigationContainer>
          <StatusBar style="auto" />
          <AppNavigator />
          <Toast />
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}
