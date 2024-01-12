import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, KeyboardAvoidingView } from "react-native"
import Icon from "react-native-vector-icons/Entypo"
const Logo = require('../../assets/images/SmallLogo.png')
const flagImg = require('../../assets/images/flag.png')
import { useEffect, useState } from "react"
import RegexValidation from "../../Helpers/RegexValidation"
import { DilogBoxAlert } from "../../component/DilogBoxAlert"
import _FetchApi from "../../service/FetchService"
import { LOGIN_SERVICE } from "../../service/apis"
import AsyncStorage from "@react-native-async-storage/async-storage"
const NumberVerify = ({navigation
}) => {
const[data,setData]=useState({
    mobileNumber:null
})
const handlchange = (e,name)=>{
    setData({
        ...data,
        [name]:e
    })
}
const handleSubmit = ()=> {
    if(!data.mobileNumber){
        DilogBoxAlert("Error","Mobile Number Is Required")
    }
    else if(!RegexValidation.phoneValidate(data.mobileNumber)){
        DilogBoxAlert("Error","Mobile Number is invalid")

    }
    else{
        LOGIN_SERVICE({username:data.mobileNumber}).then((e)=>{
            return e.data
        }).then((e)=>{
            console.log(e)
            navigation.navigate("OtpVerification",{mobileNumber:data.mobileNumber,otp:e.data[0].msg})
        }).catch((err)=>{
            console.log(err)
        })
    }

}


    return (
        <View >
            <View style={Verify.containerHome}>
                <View>
                </View>
                <View style={Verify.logoImg}>
                    <Image source={Logo} />
                </View>
                <View style={Verify.lowerPart}>
                </View>
                <View style={Verify.shadowPart}></View>
                <KeyboardAvoidingView behavior="padding">
                <View style={[Verify.upperPart, Verify.shadowPart]}>
                    <Text style={Verify.textFirstPart}>Verify Your Number</Text>
                    <Text style={Verify.textSecondLine}>We will send you an OTP on your </Text>
                    <Text style={Verify.textThirdLine}>Mobile Number</Text>
                    <View style={Verify.flagLine}>
                        <View style={Verify.flagNo}>
                            <Image source={flagImg} />
                            <Text style={Verify.textNo}>+91</Text>
                        </View>
                        <View style={Verify.enterNo}>
                            <TextInput
                            keyboardType="numeric"
                            style={{fontSize:16}} onChangeText={(e)=>handlchange(e,"mobileNumber")}  placeholder="Enter Phone Number ..." />
                        </View >
                    </View >
                    <View >
                        <TouchableOpacity onPress={handleSubmit} >
                            <Text style={Verify.title}>LET’S GO</Text>
                            <Icon name="arrow-long-right" size={18} style={Verify.icon} />
                        </TouchableOpacity>
                    </View>
                </View>
                </KeyboardAvoidingView>
            </View>
        </View>
    )
}

const Verify = StyleSheet.create(
    {
        containerHome: {
            width: '100%',
            backgroundColor: '#173144',
            height: 340,
            position: 'relative'
        },
        logoImg: {
            position: 'absolute',
            left: 97,
            top: 27,
        },
        lowerPart: {
            backgroundColor: '#FFFFFF',
            height: 480,
            width: '100%',
            borderTopLeftRadius: 60,
            borderTopRightRadius: 60,
            position: 'absolute',
            top: 280
        },
        shadowPart: {
            shadowColor: 'black',
            //     shadowOffset:{
            //         width:6,
            //         height:6
            //     },
            //    shadowOpacity:1,
            //    shadowRadius:5,
            elevation: 16,
        },
        upperPart: {
            backgroundColor: '#FFFFFF',
            height: 560,
            width: '86%',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            position: 'absolute',
            top: 200,
            right: 24,

        },
        textFirstPart: {
            color: '#0D0101',
            fontSize: 22,
            fontWeight: '600',
            textAlign: 'center',
            paddingTop: 47,
            paddingBottom: 13
        },
        textSecondLine: {
            color: '#949494',
            fontSize: 14,
            fontWeight: '400',
            textAlign: 'center'

        },
        textThirdLine: {
            color: '#949494',
            fontSize: 14,
            fontWeight: '400',
            marginBottom: 20,
            textAlign:"center"

        },
        flagLine: {
            flexDirection: 'row',
            paddingTop: 15,
            paddingBottom: 15,
            paddingRight: 1,
            paddingLeft: 1,
            width:280,
            paddingTop: 1,
            paddingBottom: 1,
            paddingLeft: 10,
            paddingRight: 1,
            borderColor: '#cccccc',
            borderWidth: 1,
            borderRadius: 12,
            marginTop: 40,
            marginLeft: 15
        },
        flagNo: {
            flexDirection: 'row',
            paddingRight: 15,
            paddingTop: 15,
        },
        enterNo: {
            borderRadius: 25,
        },
        textNo: {
            paddingLeft: 6,
            paddingRight: 10,
            color: '#100E0E',
            fontSize: 14,
            fontWeight: '400'
        },
        inputNumber: {
            color: '#ACA8A8',
            fontSize: 14,
            fontWeight: '400'
        },
        title: {
            fontSize: 18,
            fontWeight: '700',
            color: 'white',
            textAlign: 'center',
            textAlignVertical: 'center',
            marginTop: 18,
            height: 50,
            backgroundColor: '#FF453A',
            borderCurve: 'circular',
            borderRadius: 12,
            width: 290,
            marginStart: 10,
            marginBottom: 20,
            paddingRight: 40
        },
        icon: {
            position: 'absolute',
            left: 200,
            top: 35,
            color: "white"
        }
    })

export default NumberVerify