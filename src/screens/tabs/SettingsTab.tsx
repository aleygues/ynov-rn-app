import {
  PermissionsAndroid,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import messaging from '@react-native-firebase/messaging';
import { useEffect, useState } from 'react';
import axios from 'axios';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
  },
  scroll: {
    flex: 1,
    padding: 12,
    display: 'flex',
    gap: 6,
  },
});

export function SettingsTabScreen() {
  const [token, setToken] = useState('');
  async function onEnable() {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    console.log(result);
    const token = await messaging().getToken();
    console.log(`Got token => ${token}`);
    setToken(token);
  }

  useEffect(() => {
    async function sendToken() {
      if (token) {
        const result = await axios.post(
          `http://10.0.2.2:3000/api/push-tokens`,
          { token },
        );
        console.log(result.data);
      }
    }
    sendToken();
  }, [token]);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Button onPress={onEnable} label="Activer les notifications" />
        {token && <Text>Le token est {token}</Text>}
      </ScrollView>
    </View>
  );
}
