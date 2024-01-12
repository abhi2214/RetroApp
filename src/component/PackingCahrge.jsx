

import { View, Text } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Icon from 'react-native-vector-icons/AntDesign'


const PackingCharge = ({ heading, title, placeholder }) => {

    return <>
        <View style={{ marginTop: 15 }}>
            <Text>{heading} </Text>
        </View>



        <View style={{ flexDirection: "row", borderWidth: 0.5, marginTop: 5, alignItems: "center", borderRadius: 5, borderColor: "gray" }}>


            <View style={{ flex: 2, flexDirection: "row", justifyContent: "space-between", borderRightWidth: 0.5 }}>
                <View style={{ marginHorizontal: 5 }}>
                    <Text style={{ fontSize: 15, paddingVertical: 13}}>{title} </Text>
                </View>



                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginHorizontal: 10 }}>


                    <Text>
                        <Icon name={"down"} />


                    </Text>


                </View>



            </View>





            <View style={{ flex: 3, marginHorizontal: 5 }}>

                <TextInput placeholder={placeholder} placeholderTextColor={"black"} style={{ fontSize: 15 }} />

            </View>


        </View>


    </>



}

export default PackingCharge