

import { NavigationContainer } from '@react-navigation/native';
import NumberVerify from '../pages/numberVerify/verifyNo';
import OtpVerification from '../pages/otpVerification/otp';
import SplashScreen from '../pages/splash';
import { createStackNavigator } from '@react-navigation/stack';


const StackNavigation = () => {
  const Stack = createStackNavigator()
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }} >
        <Stack.Screen name='Splash' component={SplashScreen} />
        <Stack.Screen name="NumberVerify" component={NumberVerify} />
        <Stack.Screen name="OtpVerification" component={OtpVerification} />
        
       
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default StackNavigation