import { View, Image, StyleSheet, Text } from "react-native";
import GlobalStyles from "../../assets/styles/globalStyles";

const images = require('../../assets/images/logo.png')

const Retropacker = () => {
    return (
        <View style={CustomStyles.container}>
            <View style={CustomStyles.image}>
                <Image source={images} />
            </View>
        </View>
    )
}

const CustomStyles = StyleSheet.create({
    container:{
        backgroundColor:'#173144',
        height:900,
        width:'100%'
    },
    image:{
        alignItems:'center',
        paddingTop:310,
    }
})

export default Retropacker