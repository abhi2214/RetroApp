import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native"
import PenIcons from 'react-native-vector-icons/Entypo';
import Icon from 'react-native-vector-icons/AntDesign';
import LrInputField from "../component/LrInputField/"
import { useState } from "react";



const Dropdown = ({ title, content, border }) => {

    const [dropdown, setdropdown] = useState(false)
    const makedropdown = () => {
        setdropdown(!dropdown)


    }
    return <>
        <TouchableOpacity onPress={makedropdown} >
            <View style={border ? { borderWidth: 0.2, borderColor:"gray", flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderRadius: 7, marginTop: 20, paddingHorizontal: 10, marginHorizontal: 15, height: 52, borderColor: "gray" } : null}>

                <View>
                    <Text style={{ color: "black", fontSize: 16,fontFamily:"roboto" }}>{title} </Text>
                </View>
                <View>
                    <Icon name="caretdown" style={dropdown ? Lrdetailss.caretdown : Lrdetailss.caretdown_default} />
                </View>

            </View>


        </TouchableOpacity>

        <View>
            {
                dropdown ? content : null

            }



        </View>


    </>



}

const Lrdetailss = StyleSheet.create({

    LorryReceipt: {
        fontSize: 20,
        paddingTop: "5%",
        paddingBottom: "5%",
        color: "black",

    },
    caretdown:{
        transform:[{rotate:"180deg"}],
    },
    caretdown_default:{
        transform:[{rotate:"0deg"}],
    }
})

export default Dropdown