import Icon from 'react-native-vector-icons/FontAwesome';
import Icon1 from 'react-native-vector-icons/Entypo';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
// import styles from '../assets/styles/globalStyle';
const { StyleSheet, View, Text } = require("react-native")


const CustomCallField = ({ text, number, icon, colour }) => {
   return (
      <View style={CustomCallStyles.outer}>
         <Icon name="user-circle" size={60} color="#173144" />
         <View style={CustomCallStyles.second}>
            <View><Text style={[CustomCallStyles.second_inner_number, CustomCallStyles.input_border]}>{number}</Text></View>

            <View style={CustomCallStyles.second_inner}>
               <Icon2 name={icon} size={16} color={colour} />
               <Text style={CustomCallStyles.second_inner_text}>{text}</Text>
            </View>

         </View>
         <Icon1 name="dots-three-vertical" size={20} color="#173144F7" />
      </View>

   )
}

const CustomCallStyles = StyleSheet.create({
   outer: {
      alignItems: "center",
      justifyContent: "space-between",
      flexDirection: "row",
      borderColor: '#C3C3C3',
      borderRadius: 8,
      borderWidth: 1,
      height: 70,
      paddingRight: 4,
      paddingLeft: 15,
      backgroundColor:'white',
      marginBottom: 10,
      marginHorizontal: 15
      // padding:25-10,

   },
   second: {
      paddingLeft:10,
      paddingTop: 10,
      paddingBottom: 10
   },
   input_border: {
      paddingTop: 4,
      alignItems: "center",
      justifyContent: "space-between",
      flexDirection: "row",
      width: "80%",
      height: 26
   },
   input_text: {
      color: '#000',
      fontSize: 18,
   },
   second_inner_number: {
      color: '#000',
      fontSize: 16,
   },
   second_inner_text: {
      paddingBottom: 4,
      paddingLeft: 8,
      fontSize: 11

   },

   second_inner: {
      paddingRight: '40%',
      flexDirection: "row",
   }
})

export default CustomCallField