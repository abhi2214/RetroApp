import { StyleSheet, TextInput } from "react-native"


const InputFeild = ({ placeholder,title, handleChange, name,type ,value}) => {
    return (
        <TextInput
            name={name}
            style={CustomStyles.input_feild}
            placeholder={placeholder}
            onChangeText={(e)=>handleChange(e, name)}
            keyboardType={type}
            value={value}
            title={title}
        />
    )
}

const CustomStyles = StyleSheet.create({
    input_feild: {
        
        paddingHorizontal:10,
        borderWidth: 1,
        borderColor: '#cccccc',
        borderRadius:8,
        
    }
});

export default InputFeild
