const { StyleSheet, TextInput } = require("react-native")

const CustomTextFeild = ({
    placeholder,
    name,
    handleChange
}) => {
    const { input_feild } = CustomStyles
    return (
        <TextInput
        name={name}
        onChangeText={(e)=>handleChange(e,name)}
            style={input_feild}
            placeholder={placeholder}
        />
    )
}

const CustomStyles = StyleSheet.create({
    input_feild: {
        width: '100%',
        padding: 10,
        borderWidth: 1,
        borderColor: '#cccccc',
        borderRadius: 4
    }
})

export default CustomTextFeild




