import { View, Text, StyleSheet, Image } from "react-native"

const Logo = require('../../assets/images/logo.png')
import { useEffect } from "react"

const SplashScreen = ({navigation}) => {
    useEffect(()=>{
        setTimeout(()=>{navigation.navigate('NumberVerify')},1000)

    },[])
    return <>
    <View  style={{flex:1}}>
            <View style={HomeStyle.containerHome}>
                <View style={HomeStyle.logoImg} >
                    <Image source={Logo} />
                </View>
            </View>
         </View></>
}


const HomeStyle = StyleSheet.create(
    {
        containerHome: {
            flex:1,
            height: 760,
            backgroundColor: '#173144',
            position: 'relative'
        },
        logoImg: {
            position: 'absolute',
            left: 54,
            top: 256
        }
    }
)

export default SplashScreen