import { StyleSheet, Text, ActivityIndicator, TouchableOpacity } from "react-native"
import Icon from 'react-native-vector-icons/FontAwesome'


const CustomButton = ({ placeholder,onPressFn,disabled }) => {
    return (
        <TouchableOpacity disabled={disabled} onPress={onPressFn} style={CustomStyles.button_primary}>
            <Text style={CustomStyles.button_text}>
                {placeholder}
            </Text>
{disabled ? <ActivityIndicator color={"white"} size={"small"} />:<Icon name={"long-arrow-right"} size={17} color={"white"} fontWeight={600}/>}

        </TouchableOpacity>
    )
}
const CustomStyles = StyleSheet.create({
    button_primary: {
        marginTop: 15,
        padding:10,
        backgroundColor: 'rgba(255, 69, 58, 0.69)',
        textAlign: 'center',
        borderRadius: 10,
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
        gap:10,
        marginHorizontal:15,
        
        
        
    },
    button_text: {
        color: '#ffffff',
        textAlign: 'center',
        fontSize: 16,
        textTransform: 'uppercase',
        fontWeight: 'bold'
    }
});

export default CustomButton