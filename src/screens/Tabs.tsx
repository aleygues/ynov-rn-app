import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeTabScreen } from './tabs/HomeTab';
import { MyAdsTabScreen } from './tabs/MyAdsTab';
import Icon from 'react-native-vector-icons/Feather';
import { colors } from '../../common';
import { SettingsTabScreen } from './tabs/SettingsTab';

export type TabsParamList = {
  HomeTab: {};
  MyAdsTab: {};
  SettingsTab: {};
};

const Tab = createBottomTabNavigator<TabsParamList>();

export function TabsScreen() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: {
          backgroundColor: 'white',
          height: 64,
        },
        tabBarItemStyle: {
          height: '100%',
        },
        tabBarIconStyle: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          color: '#AFAFAF',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          paddingBottom: 8,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeTabScreen}
        options={{
          title: 'Annonces',
          tabBarIcon: ({ color }) => (
            <Icon name="home" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="MyAdsTab"
        component={MyAdsTabScreen}
        options={{
          title: 'Mes annonces',
          tabBarIcon: ({ color }) => (
            <Icon name="list" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsTabScreen}
        options={{
          title: 'Paramètres',
          tabBarIcon: ({ color }) => (
            <Icon name="settings" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
