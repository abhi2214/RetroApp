const { View, Text, StyleSheet, TouchableOpacity, ScrollView } = require("react-native")
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from "react-native-vector-icons/Entypo"
import LeadsMoreOption from './LeadsMoreOption';
import { useState } from 'react';



const FormatComponent = ({name, city , number}) => {
    const [Ldsmotn,showldsoptn]=useState(false)

    const LeadsMoreOptionfn=()=>{
        showldsoptn(true)
    }
    const LeadsMoreOptionclosefn=()=>{
        showldsoptn(false)
    }
    return (
        
            <View style={CustomFormatStyles.outer}>
                <FontAwesome name="user-circle" size={40} color="#173144" style={{bottom:18}}/>
                <View style={CustomFormatStyles.second_inner}>
                    <View ><Text style={CustomFormatStyles.second_inner_text}>{name}</Text></View>
                    <View style={CustomFormatStyles.inner_border}><Text style={CustomFormatStyles.inner_border_text}>VIP</Text></View>
                    <View><Text style={CustomFormatStyles.third_inner_text}>Delhi - {city}    {number}</Text></View>
                </View>
                <FontAwesome5 name="phone-alt" size={13} color="#173144" style={{bottom:40,paddingLeft:30}}/>
                <TouchableOpacity onPress={LeadsMoreOptionfn} >
                <Entypo name="dots-three-vertical" size={13} color="black" style={{bottom:40}}/>
                </TouchableOpacity>
                <LeadsMoreOption visible={Ldsmotn} LeadsMoreOptionClose={LeadsMoreOptionclosefn}/>
            </View>
            
    )
}

const CustomFormatStyles = StyleSheet.create({
    outer: {
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        borderColor: '#F8F8F8',
        borderRadius: 8,
        borderWidth: 1,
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
})

export default FormatComponent