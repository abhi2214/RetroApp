import { View, Image, StyleSheet, Text, ScrollView } from "react-native";
import Header from "../../component/header";
import Footer from "../../component/Footer";
const image = require('../../assets/images/bell.jpeg')

const EmptyNotification = () => {
    return (
            <>
                <Header details={{
                    barbtn: {
                        visible: false,
                    },
                    backbtn: {
                        visible: true,
                    },
                    title: {
                        visible: true,
                        text: "Notification"
                    },
                    searchbtn: {
                        visible: false
                    },
                    threedots: {
                        visible: false
                    }
                }
                } />
                
                <ScrollView>
                    <View style={CustomStyles.image}>
                        <Image source={image} />
                    </View>
                    <View>
                        <Text style={CustomStyles.text}>No Notification Here !</Text>
                    </View>
                </ScrollView>
            
            <Footer />
        </>
    )
}
const CustomStyles = StyleSheet.create({
    image: {
        alignItems: 'center',
        paddingTop: 250,
    },
    text: {
        color: 'grey',
        fontWeight: '400',
        textAlign: 'center',
        fontSize: 23,

    },
})

export default EmptyNotification