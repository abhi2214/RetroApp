import { AlertNotificationRoot } from 'react-native-alert-notification';
import GlobelContexterProvider from './src/context/providerGlobalContexter';
import MainRouting from './src/route/mainRouting';
 
const App = () => {
  return <>
  <AlertNotificationRoot>
    <GlobelContexterProvider> 
        <MainRouting /> 
    </GlobelContexterProvider>
    </AlertNotificationRoot>
  </>
}


export default App


