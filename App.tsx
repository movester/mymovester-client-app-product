import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import StretchingPage from './src/screens/StretchingPage';
import StretchingDetail from './src/screens/StretchingDetail';
import ErrorBoundary from './src/components/ErrorBoundary';
import { enableScreens } from 'react-native-screens';

enableScreens();

export type RootStackParamList = {
  StretchingPage: undefined;
  StretchingDetail: { id: number };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <ErrorBoundary>
        <Stack.Navigator
          screenOptions={{
            headerShown: true,
            cardStyle: { backgroundColor: '#fff' },
          }}
        >
          <Stack.Screen
            name="StretchingPage"
            component={StretchingPage}
            options={{
              title: '스트레칭',
              headerTitleAlign: 'center',
            }}
          />
          <Stack.Screen
            name="StretchingDetail"
            component={StretchingDetail}
            options={{
              title: '상세 정보',
              headerTitleAlign: 'center',
            }}
          />
        </Stack.Navigator>
      </ErrorBoundary>
    </NavigationContainer>
  );
}
