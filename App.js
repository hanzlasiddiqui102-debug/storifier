import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import all screens
import OnboardingScreen1 from './screens/OnboardingScreen1';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import OTPVerificationScreen from './screens/OTPVerificationScreen';
import FillProfileScreen from './screens/FillProfileScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import StoryDetailsScreen from './screens/StoryDetailsScreen';
import AIGenerationScreen from './screens/AIGenerationScreen';
import PreviewManualStoryScreen from './screens/PreviewManualStoryScreen';
import GeneratedStoryScreen from './screens/GeneratedStoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';
import WithdrawScreen from './screens/WithdrawScreen';
import WithdrawSuccessScreen from './screens/WithdrawSuccessScreen';
import AllStoriesScreen from './screens/AllStoriesScreen';
import TabNav from './navigation/TabNav';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen1} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
        <Stack.Screen name="FillProfile" component={FillProfileScreen} />
        <Stack.Screen name="MainTabs" component={TabNav} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="StoryDetails" component={StoryDetailsScreen} />
        <Stack.Screen name="AIGeneration" component={AIGenerationScreen} />
        <Stack.Screen name="PreviewManualStory" component={PreviewManualStoryScreen} />
        <Stack.Screen name="GeneratedStory" component={GeneratedStoryScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="Withdraw" component={WithdrawScreen} />
        <Stack.Screen name="WithdrawSuccess" component={WithdrawSuccessScreen} />
        <Stack.Screen name="AllStories" component={AllStoriesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
