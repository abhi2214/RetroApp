import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import GlobalStyles from "../assets/styles/globalStyles";
import Icon from 'react-native-vector-icons/Ionicons';




const SubmitButton = () => {
    return (
      <View style={GlobalStyles.container}>
        <Text style={Submit.title}>SUBMIT</Text>
        <TouchableOpacity style={Submit.icon}>
          <Icon name="arrow-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>
    )
  }

const Submit = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        textAlign:'center',
        textAlignVertical:'center',
        marginTop:50,
        height:50,
        backgroundColor:'rgba(255, 69, 58, 0.69)',
        borderCurve:'circular',
        borderRadius:5,
        width: 320,
        marginStart:37,
        marginBottom:20
    },
    icon: {
        position: 'absolute',
        left: 250,
        top:65
      },
}
)







  export default SubmitButton