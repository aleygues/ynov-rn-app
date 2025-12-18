import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabsScreen } from './src/screens/Tabs';
import { AdScreen } from './src/screens/Ad';
import { CreateAdScreen } from './src/screens/CreateAd';
import { Alert } from 'react-native';
import messaging from '@react-native-firebase/messaging';

// Register background handler
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

export type StackParamList = {
  Ad: { adId: number };
  CreateAd: undefined;
  Tabs: undefined;
};

const Stack = createNativeStackNavigator<StackParamList>();

function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName="Tabs"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Tabs" component={TabsScreen} />
      <Stack.Screen
        name="Ad"
        component={AdScreen}
        options={{ headerTitle: 'Annonce', headerShown: true }}
      />
      <Stack.Screen
        name="CreateAd"
        component={CreateAdScreen}
        options={{ headerTitle: 'Nouvelle annonce', headerShown: true }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  React.useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });

    return unsubscribe;
  }, []);

  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}
