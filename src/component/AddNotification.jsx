const { View, Modal,Text, StyleSheet } = require("react-native")
import { Dimensions, TouchableOpacity, TouchableWithoutFeedback } from "react-native"
const windowWidth = Dimensions.get("window").width

const AddNotification = ({visible,onclose})=>{

    return <Modal animationType="fade"
   visible={visible}
   transparent={true}
   onRequestClose={onclose}

    >
    <TouchableWithoutFeedback onPress={onclose}>
<View style={custstyle.ModalContainer} >
    
    <View style={custstyle.ModalInnerContainer}>
       <View>
        <Text style={{fontSize:20,color:"black",fontWeight:500}} >Add Notification</Text>
       </View>
       <View>
        <TouchableOpacity>
        <Text style={{marginTop:10,fontSize:15}} >At time of event</Text>
        </TouchableOpacity>
        <TouchableOpacity>
        <Text style={{marginTop:10,fontSize:15}} >30 minuts before</Text>
        </TouchableOpacity>
        <TouchableOpacity>
        <Text style={{marginTop:10,fontSize:15}} >1 hour befor</Text>
        </TouchableOpacity>
        <TouchableOpacity>
        <Text style={{marginTop:10,fontSize:15}} >Custom...</Text>
        </TouchableOpacity>


       </View>

    </View>
</View>
    </TouchableWithoutFeedback>

    </Modal>
}
const custstyle = StyleSheet.create({
    ModalContainer:{
        flex:1,
        
        justifyContent:"center",
        alignItems:"center"
    },ModalInnerContainer:{
        width:windowWidth-50,
        backgroundColor:"white",
        padding:20,
        shadowColor:"black",
        shadowOffset:{
            width:1,
            height:1
        },shadowOpacity:1,
        elevation:5,
        shadowRadius:10,
        borderRadius:5
        
        
    }
})
export default AddNotification