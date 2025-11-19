import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/home';
import SettingsScreen from './screens/settings';
import { StyleSheet } from 'react-native';
import { Appbar, PaperProvider } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';
import { RootStackParamList } from './types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function CustomNavigationBar({
  navigation,
  route,
  options,
  back,
} : any) {

  const title = getHeaderTitle(options, route.name);
  const backgroundColor =
    options.headerStyle?.backgroundColor ?? '#6200ee';

  const tintColor =
    options.headerTintColor ?? '#fff';

  return (
    <Appbar.Header style={{ backgroundColor }}>
      {back ? (
        <Appbar.BackAction
          onPress={navigation.goBack}
          color={tintColor}
        /> 
      ): null}

      <Appbar.Content
        title={title}
        color={tintColor}
      />

      {!back ? (
        <Appbar.Action
          icon="cog-outline"
          color={tintColor}
          onPress={() => navigation.navigate('Settings')}
        />
      ) : null}
    </Appbar.Header>
  );
}

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home"
          screenOptions={{
            header: (props) => <CustomNavigationBar {...props} />,
          }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});