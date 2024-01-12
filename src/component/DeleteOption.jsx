const { Modal, View, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback } = require("react-native")

import DeleteIcon from "react-native-vector-icons/AntDesign"

const DeleteOption = ({visible,closedlt})=>{
    
    return <Modal transparent={true} animationType={'fade'} visible={visible} onRequestClose={closedlt} >
<View style={custStyle.ModalContainer}>


    <TouchableWithoutFeedback onPress={closedlt} >
        <View>
            <TouchableOpacity style={custStyle.innerModalContainer}>
                <Text>Delete</Text>
                <DeleteIcon name={"delete"} size={20}/>
            </TouchableOpacity>
        </View>
        </TouchableWithoutFeedback>
       
    

</View>

    </Modal>

}
const custStyle=StyleSheet.create({
    ModalContainer:{
        flex:1,
        justifyContent:"flex-end",
        flexDirection:"row"
        
    },
    innerModalContainer:{
        flexDirection:"row",gap:10,backgroundColor:"white",paddingHorizontal:20,paddingVertical:15,
        shadowColor:"black",
        shadowOffset:{
            width:1,
            height:1
        },
        shadowOpacity:0.99,
        shadowRadius:10,
        elevation:5,
        margin:40
    }
})



export default DeleteOption