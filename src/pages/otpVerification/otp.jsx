import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity } from "react-native"
const Logo = require('../../assets/images/SmallLogo.png')
import { useRef, useState, useEffect, useContext } from "react"
import CustomButton from "../../component/button"
import { useRoute } from "@react-navigation/native"
import { toFormData } from "axios"
import { LOGIN_VERIFY_SERVICE } from "../../service/apis"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { GlobelContexter } from "../../context/globelContexter"
import { DilogBoxAlert } from "../../component/DilogBoxAlert"
import { LOGIN_SERVICE } from "../../service/apis"
const OtpVerification = ({ navigation }) => {
    const [submitbtn, setSubmitBtn] = useState(false)

    const { checkSession } = useContext(GlobelContexter)
    const phoneNumber = useRoute()

    const otpbox1 = useRef(null)
    const otpbox2 = useRef(null)
    const otpbox3 = useRef(null)
    const otpbox4 = useRef(null)

    const [otpData, setOtpData] = useState({
        otp1: null,
        otp2: null,
        otp3: null,
        otp4: null
    })

    const resendOtp = () => {
        setSubmitBtn(true)
        LOGIN_SERVICE({ username: phoneNumber.params.mobileNumber }).then((e) => {
            return e.data
        }).then((e) => {
            DilogBoxAlert("", `Otp has been sent on ${phoneNumber.params.mobileNumber}`)
            setSubmitBtn(false)
            console.log(e)
        }).catch((err) => {
            console.log(err)
        })
    }




    const handleSubmit = () => {
        const otpVlidate = Object.values(otpData).some((e) => {
            return e == null
        })

        if (otpVlidate == false) {
            setSubmitBtn(true)
            const mergedOtpvalues = Object.values(otpData).join("")
            console.log(mergedOtpvalues)
            LOGIN_VERIFY_SERVICE({
                username: phoneNumber.params.mobileNumber,
                passwd: mergedOtpvalues
            }).then((e) => {
                // console.log(e.data)
                setSubmitBtn(false)
                storeToken(e.data.data[0])

            }).catch((err) => {
                setSubmitBtn(false)
                console.log(err)
                if (err.status == "401") {
                    DilogBoxAlert("", err.message)
                }
                else {
                    DilogBoxAlert("", err.message)
                }
            })
        }
    }
    

    const storeToken = async (e) => {
        
        
        console.log(e)
        try {
            const sessData = {
                sessToken:e.sessToken,
                newUser:e.new_user,
                name:e.name,
                phone:e.phone,
                email:e.email
            }
            await AsyncStorage.setItem("SESSION_DATA", JSON.stringify(sessData))
            checkSession()
            

        }
        catch (error) {
            console.log(error)
        }
    }

    return (
        <View >
            {/* {console.log(phoneNumber.params.mobileNumber)} */}

            <View style={Verify.containerHome}>
                <View>
                </View>
                <View style={Verify.logoImg}>
                    <Image source={Logo} />
                </View>
                <View style={Verify.lowerPart}>
                </View>
                <View style={Verify.shadowPart}></View>
                <View style={[Verify.upperPart, Verify.shadowPart]}>
                    <Text style={Verify.textFirstPart}>OTP Verification</Text>
                    <Text style={Verify.textSecondLine}>Enter the OTP sent to your number  </Text>
                    <Text style={[Verify.textSecondLine, { fontSize: 16, marginTop: 10 }]}>{phoneNumber.params.mobileNumber}</Text>
                    <Text>{phoneNumber.params.otp}</Text>
                    <View style={Verify.otpMargin}>

                        <View style={{ flexDirection: "row", justifyContent: "space-between" }} >
                            <TextInput
                                ref={otpbox1}
                                maxLength={1}
                                style={{ borderColor: "black", borderWidth: 1, width: 40, textAlign: "center", borderColor: "#173144", borderRadius: 10 }}
                                keyboardType="numeric"
                                onChangeText={(e) => {
                                    if (e.length == 1) {
                                        setOtpData({
                                            ...otpData
                                            , otp1: e
                                        })
                                        otpbox2.current.focus();
                                    }
                                    else {
                                        setOtpData({
                                            ...otpData,
                                            otp1: null
                                        })
                                        otpbox1.current.focus()
                                    }
                                }}
                            />

                            <TextInput
                                ref={otpbox2}
                                maxLength={1}
                                style={{ borderColor: "black", borderWidth: 1, width: 40, textAlign: "center", borderColor: "#173144", borderRadius: 10 }}
                                keyboardType="numeric"
                                onChangeText={(e) => {
                                    if (e.length == 1) {
                                        setOtpData({
                                            ...otpData
                                            , otp2: e
                                        })

                                        otpbox3.current.focus();
                                    }
                                    else if (e.length == 0) {
                                        setOtpData({
                                            ...otpData
                                            , otp2: null
                                        })
                                        otpbox1.current.focus()
                                    }
                                }} />

                            <TextInput
                                ref={otpbox3}
                                maxLength={1}
                                style={{ borderColor: "black", borderWidth: 1, width: 40, textAlign: "center", borderColor: "#173144", borderRadius: 10 }}
                                keyboardType="numeric"
                                onChangeText={(e) => {
                                    if (e.length >= 1) {
                                        setOtpData({
                                            ...otpData
                                            , otp3: e
                                        })
                                        otpbox4.current.focus();
                                    }
                                    else {
                                        setOtpData({
                                            ...otpData
                                            , otp3: null
                                        })
                                        otpbox2.current.focus()
                                    }
                                }} />

                            <TextInput
                                ref={otpbox4}
                                maxLength={1}
                                style={{ borderColor: "black", borderWidth: 1, width: 40, textAlign: "center", borderColor: "#173144", borderRadius: 10 }}
                                keyboardType="numeric"
                                onChangeText={(e) => {
                                    if (e.length == 1) {
                                        setOtpData({
                                            ...otpData
                                            , otp4: e
                                        })
                                        otpbox4.current.focus();
                                    }
                                    else {
                                        setOtpData({
                                            ...otpData
                                            , otp4: null
                                        })
                                        otpbox3.current.focus()
                                    }
                                }} />
                        </View>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "center", marginVertical: 15 }} >
                        <Text >Don’t Receive OTP ?  </Text>
                        <TouchableOpacity onPress={() => resendOtp()} ><Text style={Verify.resend}>Resend OTP</Text></TouchableOpacity>
                    </View>
                    <View>
                        <CustomButton placeholder={"VERIFY"} onPressFn={() => handleSubmit()} disabled={submitbtn} />
                    </View>
                </View>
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
            textAlign: 'center',


        },
        textThirdLine: {
            color: '#949494',
            fontSize: 14,
            fontWeight: '400',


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
            left: 190,
            top: 35
        },
        resend: {
            color: "#E02A2A",

            fontWeight: '400'

        },
        dontReceive: {
            color: '#949494',
            fontSize: 14,
            fontWeight: '400',
            textAlign: 'center',
            marginBottom: 20,
            marginTop: 20
        },
        otpMargin: {
            marginTop: 70,
            marginLeft: 30,
            marginRight: 30

        }
    })

export default OtpVerification