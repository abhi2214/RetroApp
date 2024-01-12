import { useState } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, Button } from "react-native"
import Header from "../../component/header";
import CustomButton from "../../component/button";
// import InputFeild from "../../component/text_field";
import PenIcon from 'react-native-vector-icons/EvilIcons'
import CustomTextFeild from "../../component/textfeild";
import Down from 'react-native-vector-icons/AntDesign'
import Calendar from 'react-native-vector-icons/AntDesign'
import DatePicker_ from "../../component/DatePicker_";

import PackingCharge from "../../component/PackingCahrge";
import Footer from "../../component/Footer";
import { TouchableOpacity } from "react-native-gesture-handler";
import { DilogBoxAlert } from "../../component/DilogBoxAlert";
import { ADD_QUOTATION_SERVICE } from "../../service/apis";
import RegexValidation from "../../Helpers/RegexValidation";
import Icon from 'react-native-vector-icons/AntDesign'


const AddQuotation = ({ navigation }) => {
    const[formData,setFormData] = useState([])
    const [showdatepicker, setshowdatepicker] = useState(false)
    const [flag, setFlag] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [data, setData] = useState({
        document_no: null,
        full_name: null,
        que_from: null,
        que_to: null,
        date: null,
        email: null,
        address: null
    })

    const closedatepicker = (e) => {
        setshowdatepicker(e)
    }
    const pushdate = (e) => {
        const temp = new Date(e)
        const year = temp.getFullYear()
        const month = temp.getMonth()
        const day = temp.getDate()
        const tm = `${day}/${month}/${year}`

        setData({
            ...data,
            date: tm
        })

    }
    const handleChange = (e, name) => {
        setData({
            ...data,
            [name]: e

        })
        
    }
    const handleSubmit = () => {
        setFormData([...formData,data])
        if (!data.document_no) {
            DilogBoxAlert("Document number is required")
            setFlag(false)

        }
        else if (!data.full_name) {
            DilogBoxAlert("Customer name is required")
            setFlag(false)
        }
        else if (!data.que_from) {
            DilogBoxAlert("'From' field is required")
            setFlag(false)
        }
        else if (!data.que_to) {
            DilogBoxAlert("'To' field is required")
            setFlag(false)
        }
        else if (!RegexValidation.emailValidate(data.email)) {
            DilogBoxAlert("Email is required")
        }
        else if (!data.address) {

            DilogBoxAlert("Address is required")
            setFlag(false)
        } else {
            setFlag(true)
            setIsLoading(true)
            ADD_QUOTATION_SERVICE(data).then((e) => {
                console.log(e.data)
                setIsLoading(false)
            })

        }
        if (flag) {

        }

    }

console.log('AllData' ,formData)
    return <>
        <Header navigation={navigation} details={{
            barbtn: {
                visible: false,
            },
            backbtn: {
                visible: true,
            },
            title: {
                visible: true,
                text: "Add Quotation"
            },
            searchbtn: {
                visible: false
            },
            threedots: {
                visible: true
            }
        }
        } />

        <ScrollView>
            <DatePicker_ datepickervisibe={showdatepicker} onclose={closedatepicker} datevalue={new Date()} setdatevalue={pushdate} />

            <View style={{ marginHorizontal: 10 }} >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderWidth: 0.5, marginTop: 10, borderRadius: 5, borderColor: "gray" }}>
                    {/* <Text style={{ paddingHorizontal: 10, color: "black" }}>55675765</Text> */}
                    <TextInput placeholder="545365" onChangeText={(e) => handleChange(e, "document_no")} style={{ flex: 3 }} />
                    <PenIcon
                        name={'pencil'}
                        size={20}
                        style={{ paddingHorizontal: 10 }}
                    />

                </View>
                <View style={{ marginTop: 10 }}>
                    <CustomTextFeild name={'full_name'} handleChange={handleChange} placeholder={'Coustomer Name  '} />

                </View>


                <View style={{ flexDirection: "row", marginTop: 10, gap: 10 }}>
                    <View style={{ flex: 1 }}>
                        <CustomTextFeild name={"que_from"} handleChange={handleChange} placeholder={'From'} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <CustomTextFeild name={"que_to"} handleChange={handleChange} placeholder={'To'} />
                    </View>


                </View>

                <View style={{ flexDirection: "row", justifyContent: "space-between", borderRadius: 5, borderWidth: 0.5, marginTop: 10, paddingVertical: 10, borderColor: "gray" }}>


                    <View style={{ flex: 1, justifyContent: "center", flexDirection: "row" }} >
                        <Text style={{ fontSize: 16, color: "black" }}>  Date   </Text>
                        <Text style={{ fontWeight: 600 }}>-</Text>
                    </View>

                    <View style={{ flexDirection: "row", flex: 1, alignItems: "center", justifyContent: "left", gap: 10 }}>
                        <Calendar name={"calendar"} size={17} />
                        <TouchableOpacity onPress={() => setshowdatepicker(true)}><Text style={{ fontSize: 16, color: "black" }}>{data.date == null ? "Date" : data.date}</Text></TouchableOpacity>
                    </View>

                </View>
                <View style={{ marginTop: 10 }}>
                    <CustomTextFeild name={'email'} handleChange={handleChange} placeholder={'Email'} />

                </View>



                <View style={{ marginTop: 10, borderWidth: 0.5, borderColor: "gray", borderRadius: 9 }}>
                    <TextInput multiline={true} onChangeText={(e) => handleChange(e, "address")} numberOfLines={4} placeholder="Address" />

                </View>

                <View style={{ flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, marginTop: 30 }}>

                    <View>
                        <Text style={{ fontSize: 16, color: "black", fontWeight: 500 }}>Payment Deatils  </Text>
                    </View>

                    <View>
                        <Text> <Down name={"down"} size={16} /> </Text>
                    </View>

                </View>

                <View style={{ marginTop: 20 }}>
                    <CustomTextFeild placeholder={'Transportation Charge  '} />

                </View>


                <View>

                    <PackingCharge heading={"Packing Charge"} title={"Included"} placeholder={"000"} />

                </View>


                <View>
                    <PackingCharge heading={"Loading Charge"} title={"Included"} placeholder={"000"} />
                </View>

                <View>

                    <PackingCharge heading={"Unloading Charge"} title={"Included"} placeholder={"000"} />
                </View>

                <View>

                    <PackingCharge heading={"Unpacking Charge"} title={"Included"} placeholder={"000"} />
                </View>


                <View style={{ flexDirection: "row", marginTop: 10 }}>
                    <View style={{ flex: 1 }}>
                        <Text>Storage Charge    </Text>
                    </View>
                    <View style={{ flex: 1.5 }} >
                        <Text>Car/ Bike TPT      </Text>
                    </View>

                </View>




                <View style={{ flexDirection: "row", borderWidth: 0.5, marginTop: 5, alignItems: "center", borderRadius: 5, borderColor: "gray" }}>


                    <View style={{ flex: 2, flexDirection: "row", justifyContent: "space-between", borderRightWidth: 0.5 }}>
                        <View style={{ marginHorizontal: 5 }}>

                            <TextInput style={{ fontSize: 15, color: "black", paddingVertical: 13 }} placeholderTextColor={"black"} placeholder="000" />
                        </View>

                    </View>



                    <View style={{ flex: 3, marginHorizontal: 5 }}>


                        <View >

                            <TextInput placeholder="000" style={{ fontSize: 15, color: "black" }} placeholderTextColor={"black"} />

                        </View>
                    </View>


                </View>


                <View style={{
                    flexDirection: "row", justifyContent: "space-between", borderWidth: 0.5, marginTop: 10, borderRadius: 4, paddingHorizontal
                        : 15, marginBottom: 20
                }}>

                    <View style={{ flex: 1, borderRightWidth: 0.5, justifyContent: "space-between", flexDirection: "row", alignItems: "center" }}>
                        <Text>18  <Down name={"down"} /> </Text>
                    </View>

                    <View style={{ flex: 1, borderRightWidth: 0.5, justifyContent: "space-between", flexDirection: "row", alignItems: "center", paddingHorizontal: 10 }}>
                        <Text>Included     <Down name={"down"} /> </Text>
                    </View>

                    <View style={{ flex: 1 }}>
                        <TextInput placeholderTextColor={"black"} placeholder="000" />
                    </View>

                </View>





            </View>
            <CustomButton disabled={isLoading} onPressFn={handleSubmit} placeholder={"Submit"} />
        </ScrollView>
        <Footer navigation={navigation} />
    </>



}
const customstyles = StyleSheet.create({



    inputfieldss: {
        borderWidth: 1,
        borderColor: "gray",


        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderColor: '#ccc',
        borderRadius: 10,
        fontSize: 16,
        maxWidth: "100%",

    }, padd: {


    }, secinput: {

        paddingLeft: 10,



    }, smallinput1: {
        borderWidth: 2,
        borderColor: "gray",
        width: 500,
        height: 60,
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderColor: '#ccc',
        borderRadius: 10,
        fontSize: 16,
        maxWidth: "50%",

    }, ddd: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 5,
        maxWidth: "99%"
    }, textarr: {
        height: 150
    }, paymentsdet: {
        paddingTop: 50

    }, paymenttext: {
        fontSize: 30,
        color: "black",
        paddingLeft: 10,
    }, icoo: {
        fontSize: 30,
    }, packagechargeheading: {
        paddingTop: 33,
        paddingLeft: 10,
        fontSize: 20
    }, sss: {
        flexDirection: "row",
        maxWidth: "68%"
    }, gst: {
        color: "black"
    }, includeicon: {
        fontSize: 15

    }

})



export default AddQuotation