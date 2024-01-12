import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CallLog from '../pages/callLog/callLog';
import CustomDrawer from './customDrawer'
import PackingList from '../pages/packingList';
import AddQuotation from '../pages/addQuotation/AddQuotation';
import LrDetails from '../pages/LrDetails/LrDetails';
import ProfileInfo from '../pages/profileInfo/ProfileInfo';
import CreateFollowUp from '../pages/createFollowUp/CreateFollowUp';
import MoneyReceipt from '../pages/moneyReceipt';
import AddLable from '../pages/addLable/addlables';
import AddLead from '../pages/addLead';
import LastActivity from '../pages/lastActivity';
import Menu from '../pages/menu';
import QuotationList from '../pages/quotation';
import AddInvoice from '../pages/addInvoice';
import Notification from '../pages/Notifications/Notifications';
import EmptyNotification from '../pages/Notifications/EmptyNotification';
import Bill from '../pages/Bill/bill';
import { useContext } from 'react';
import { GlobelContexter } from '../context/globelContexter';
import NewUserWelcome from '../pages/newUserWelcome';
const DrawerNavigation = () => {
    const Drawer = createDrawerNavigator()
    const {new_user}=useContext(GlobelContexter)
    console.log(new_user ,"drawrnavigation")
  
 if(new_user !==null){
  return (
    <NavigationContainer>
      {/* {console.log("newUser value:", newUser)} */}
      <Drawer.Navigator
screenOptions={{ headerShown: false }}
initialRouteName={new_user =="0" ? "CallLog" : new_user == "1" ? "newUserWelcome" :null}
drawerContent={(e) => <CustomDrawer {...e} />}>
{
  new_user =="1" &&<Drawer.Screen name='newUserWelcome' options={{swipeEnabled:false}} component={NewUserWelcome}/>
}
        <Drawer.Screen name='CallLog' component={CallLog} />
        <Drawer.Screen name='AddQuotation' component={AddQuotation} />
        <Drawer.Screen name='PackingList' component={PackingList} />
        <Drawer.Screen name='LRBility' component={LrDetails} />
        <Drawer.Screen name='UserProfile' component={ProfileInfo} />
        <Drawer.Screen name='CreateFollowUp' component={CreateFollowUp} />
        <Drawer.Screen name='MoneyReceipt' component={MoneyReceipt} />
        <Drawer.Screen name='Invoice' component={AddInvoice} />
        <Drawer.Screen name='AddLable' component={AddLable} />
        <Drawer.Screen name='AddLead' component={AddLead} />
        <Drawer.Screen name='LastActivity' component={LastActivity} />
        <Drawer.Screen name='Menu' component={Menu} />
        <Drawer.Screen name='QuotationList' component={QuotationList} />
        <Drawer.Screen name='Notification' component={Notification} />
        <Drawer.Screen name='EmptyNotification' component={EmptyNotification} />
        <Drawer.Screen name='Bill' component={Bill} />
        
      </Drawer.Navigator>
    </NavigationContainer>
  );
 }
  }


export default DrawerNavigation