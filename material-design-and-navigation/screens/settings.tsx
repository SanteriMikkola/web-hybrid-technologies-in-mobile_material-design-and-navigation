import { Text, View } from 'react-native';
import React, { useLayoutEffect, useState } from 'react';
import { Button } from 'react-native-paper';
import { styles } from '../App';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>

 export default function SettingsScreen( { navigation }: any) {
  const [dark, setDark] = useState(false);

  useLayoutEffect( () => {
    navigation.setOptions( {
      headerStyle: { backgroundColor: '#fff' },
      headerTintColor: '#6200ee',
    } );
  }, [navigation])

   return (
    <View
      style={[
        styles.container,
        { backgroundColor: dark ? '#000' : '#fff' },
      ]}
    >
      <Text style={{ color: dark ? '#fff' : '#000' }}>
        Welcome to the Settings Screen!
      </Text>

      <Button
        mode="contained"
        onPress={() => setDark(d => !d)}
        >
        Change color
      </Button>
    </View>
   );
  }