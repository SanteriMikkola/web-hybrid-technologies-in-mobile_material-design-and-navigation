import { Text, View } from 'react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../App';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>

export default function HomeScreen( { navigation }: Props ) {

  useLayoutEffect( () => {
    navigation.setOptions( {
      headerStyle: { backgroundColor: '#6200ee' },
      headerTintColor: '#fff',
      headerRight: () => (
        <Ionicons
          name="settings-outline"
          size={24}
          color="#fff"
          style={{ marginRight: 15 }}
          onPress={() => navigation.navigate( 'Settings')}
        />
      ),
    } );
  }, [])

  return (
    <View style={styles.container}>
      <Text>Welcome to the Home Screen!</Text>
    </View>
  );
}