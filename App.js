import React from 'react';
import {
  SafeAreaView,
  StatusBar,
} from 'react-native';
import RootNavigation from './pages/Navigation/navigation';
import { NavigationContainer } from '@react-navigation/native'
import { MyColors } from './assets/MyColors';

function App() {
  return (
    <NavigationContainer>
      <SafeAreaView style={{flex: 1}}>
        <StatusBar
          barStyle={'light-content'}
          backgroundColor={MyColors.primary}
        />
        <RootNavigation />
      </SafeAreaView>
    </NavigationContainer>
  );
}

export default App;