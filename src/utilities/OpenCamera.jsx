
import { launchCamera } from "react-native-image-picker"
//call FetchCamera in parent and returun value
const OpenCamera = async ()=>{
   
   try{

    const opncmera = await  launchCamera({includeBase64:true,saveToPhotos:true})
    return opncmera
    
   }catch(err){
    console.log(err)
   }
    }

export default OpenCamera