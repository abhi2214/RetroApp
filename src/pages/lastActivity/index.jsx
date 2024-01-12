import { View, Text, ScrollView } from "react-native"
import styles from "./globalStyleV";
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import CustomCallField from "./call_logC";
import Header from "../../component/header";
import Footer from "../../component/Footer";
import { useState } from "react";
import { useEffect } from "react";
import { PermissionsAndroid } from "react-native";
import CallLogs from 'react-native-call-log'
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import CallLogHistory from "../../utilities/CallLogHistory";
import Loader from "../../component/Loader";
const LastActivity = ({navigation}) => {

    const [ callData,setCallData ]= useState([])
const takeDatafn = (e)=>{
    setCallData(e)
}

const handleSearch=(e)=>{
    console.log(e)
}


    return (

        <>
        <CallLogHistory takeDatafn={takeDatafn} />
        

            <Header navigation={navigation} searchFn={handleSearch} details={{
                barbtn: {
                    visible: true,
                },
                backbtn: {
                    visible: false,
                },
                title: {
                    visible: false,
                    text: "title"
                },
                searchbtn: {
                    visible: true
                },
                threedots: {
                    visible: true
                }
            }

            } />

            
           <View style={{marginTop:10}} >
           <View style={styles.outer}>
                <View
                 style={styles.input_border}>
                    <Text
                     style={styles.input_text}>
                        Last Activity
                    </Text>
                </View>
                <FontAwesome5 
                name="sort-amount-down" 
                size={20} color="black" />
                <Entypo name="dots-three-vertical" size={20} color="black" />
            </View>
            
           </View>
           
{
    callData.length!=0 ? (

<FlatList 


style={{paddingTop:15}} 
data={callData}
renderItem={({item})=>(<View><CustomCallField text={item.timestamp} number={item.phoneNumber} type={item.type} colour={'#173144'} /></View>)}
/>

    ):<Loader/>
}
            <Footer navigation={navigation} />

          

            
        </>
    )
}


export default LastActivity