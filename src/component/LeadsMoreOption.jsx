
import Callicon from 'react-native-vector-icons/MaterialIcons'
import WhatsappIcon from 'react-native-vector-icons/FontAwesome' 
import ShareIcon from 'react-native-vector-icons/Entypo'
import DeleteIcon from 'react-native-vector-icons/AntDesign'
import { Dimensions } from "react-native"

const { Modal, View ,Text, TouchableWithoutFeedback, StyleSheet, TouchableOpacity} = require("react-native")

const windowwidth = Dimensions.get("window").width
const windowheight = Dimensions.get("window").height
const LeadsMoreOption = ({visible,LeadsMoreOptionClose})=>{
  
  

  return <Modal 
          transparent={true}
          visible = {visible}
          animationType="fade"
          onRequestClose={LeadsMoreOptionClose}
          
          >
            <TouchableWithoutFeedback onPress={LeadsMoreOptionClose}>
             <View style={custstyle.modalContainer} >
              
              <View style={custstyle.modelInner} >
                
              <View>
              <TouchableOpacity  style={{flexDirection:"row", alignItems:"center",gap:10 ,marginTop:10}} > 
                  <Callicon name={"call"} size={25}/>
                  <Text style={{fontSize:20}}>Call</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{flexDirection:"row", alignItems:"center",gap:10 ,marginTop:10}} > 
                  <WhatsappIcon name={"whatsapp"} color={'green'} size={25}/>
                  <Text style={{fontSize:20}}>whatsapp</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{flexDirection:"row", alignItems:"center",gap:10 ,marginTop:10}} > 
                  <ShareIcon name={"share"} size={25}/>
                  <Text style={{fontSize:20}}>Share</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{flexDirection:"row", alignItems:"center",gap:10 ,marginTop:10}} > 
                  <DeleteIcon name={"delete"} size={25}/>
                  <Text style={{fontSize:20}}>Delete</Text>
                </TouchableOpacity>
              </View>
              </View>
              </View>
              </TouchableWithoutFeedback>
             
          </Modal>
          
}
const custstyle = StyleSheet.create({
  modalContainer:{
    flex:1,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    
    
    
    
    
  },
  modelInner:{
    width:windowwidth-50,
    backgroundColor:"#FFFFFF",
    shadowColor:"black",
    shadowOffset:{
      width:10,
      height:2
    },
    shadowOpacity:1,
    shadowRadius:10,
    elevation:10,
    paddingHorizontal:20,
    paddingVertical:30,
    justifyContent:"center",
    marginBottom:windowheight/10
  }
})
export default LeadsMoreOption