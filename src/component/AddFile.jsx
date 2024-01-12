
import Cameraicon from 'react-native-vector-icons/Feather'
import GalleryIcon from 'react-native-vector-icons/MaterialIcons' 
import { Dimensions } from "react-native"
const { Modal, View ,Text, TouchableWithoutFeedback, StyleSheet, TouchableOpacity} = require("react-native")
const windowwidth = Dimensions.get("window").width
const AddFile = ({visible,opencamera,Opengallery,opendoc,onlcose})=>{

  
  return <Modal 
          transparent={true}
          visible = {visible}
          animationType="fade"
          onRequestClose={onlcose}>
            <TouchableWithoutFeedback onPress={onlcose}>
             <View style={custstyle.modalContainer} >
              
              <View style={custstyle.modelInner} >
                <Text style={{fontSize:18,fontWeight:600}}>File From</Text>
              <TouchableOpacity  onPress={opencamera}  style={{flexDirection:"row", alignItems:"center",gap:10 ,marginTop:5}} > 
                  <Cameraicon name={"camera"} size={20}/>
                  <Text style={{fontSize:20}}>Camera</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={Opengallery} style={{flexDirection:"row", alignItems:"center",gap:10 ,marginTop:5}} > 
                  <GalleryIcon name={"camera"} size={20}/>
                  <Text style={{fontSize:20}}>Gallery</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={opendoc} style={{flexDirection:"row", alignItems:"center",gap:10 ,marginTop:5}} > 
                  <Cameraicon name={"file"} size={20}/>
                  <Text style={{fontSize:20}}>File</Text>
                </TouchableOpacity>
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
    padding:10,
    paddingTop:20
  }
})
export default AddFile