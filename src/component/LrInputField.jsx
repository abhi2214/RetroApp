const { View, Text, TextInput } = require("react-native")
import PenIcons from 'react-native-vector-icons/Entypo';





const LrInputField = ({ title, placeholder,value, icon, handleChange }) => {
    return <>
        <View style={{ flexDirection: "row", borderColor: "gray", paddingHorizontal: 5, marginHorizontal: 15, borderRadius: 10, borderWidth: 1, marginTop: 20 }}>
            <View style={{ flex: 1, borderRightWidth: 0.5, alignItems: "center", flexDirection: "row" }} >
                <Text style={{ color: "black", fontSize: 14 }}>{title}   </Text>
            </View>
            <View style={{ flex: 2, flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 10 }} >
                <TextInput style={{ fontSize: 15 }} value={value} placeholder={placeholder} onChangeText={handleChange} />

                {

                    icon
                }
            </View>

        </View>
    </>



}

export default LrInputField