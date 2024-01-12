const { View, Text, StyleSheet } = require("react-native")
// import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import { TouchableOpacity } from 'react-native-gesture-handler';
import LeadsMoreOption from '../../component/LeadsMoreOption';
import { useState } from 'react';

const CallLogComponent = ({name, city , number}) => {
const [leadesoption,leadesfn] = useState(false)
    return <>
            <View style={CustomFormatStyles.outer}>
                <View >
                <FontAwesome6 name="user-large" size={15} color="white" style={CustomFormatStyles.iconBg} />
                </View>   
                <View style={CustomFormatStyles.second_inner}>
                    <View ><Text style={CustomFormatStyles.second_inner_text}>{name}</Text></View>
                    <View style={CustomFormatStyles.inner_border}><Text style={CustomFormatStyles.inner_border_text}>VIP</Text></View>
                    <View><Text style={CustomFormatStyles.third_inner_text}>Delhi - {city}    {number}</Text></View>
                </View>
                <View style={{flexDirection:"row" , gap:10}} >
                <FontAwesome5 name="phone-alt" size={13} color="#173144" />
                <TouchableOpacity><Entypo name="dots-three-vertical" size={13} color="black" /></TouchableOpacity>
                </View>
            </View>
            </>
}

const CustomFormatStyles = StyleSheet.create({
    outer: {
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        borderColor: '#F8F8F8',
        borderRadius: 4,
        borderBottomWidth: 4,
        marginTop: 8,
        marginHorizontal:15,
        height: 120,
        paddingRight: 6,
        paddingLeft: 10,
       
      
    },
    second_inner: {
        paddingRight: 70
    },
    second_inner_text: {
        color: '#000',
        fontSize: 14,
        fontWeight: '400',
        bottom:20
    },
    third_inner_text:{
        color: '#000',
        fontSize: 13,
        fontWeight: '400',
        bottom:2
    },

    inner_border: {
        width: '44%',
        backgroundColor: '#173144',
        borderRadius: 40,
        height: 25,
        bottom:8
    },
    inner_border_text: {
        textAlign: 'center',
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
        paddingTop: 5

        // height:25,

    },
    iconBg:{
        borderWidth:1,
        backgroundColor:'#173144',
        borderRadius:100,
        bottom:15,
        padding:10,
    }
    // boxes:{
    //     borderWidth:1,
    //     backgroundColor:'black',
    //     borderRadius:100,
    //     bottom:18,
    //     padding:10

    // }
})

export default CallLogComponent