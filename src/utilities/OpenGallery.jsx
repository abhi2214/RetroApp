
import { launchImageLibrary } from "react-native-image-picker"
//call FetchCamera in parent and returun value
const OpenGallery = async ()=>{
   
   
        const opnglry = await  launchImageLibrary({includeBase64:true,mediaType:"photo"})
        return opnglry
        
    }

export default OpenGallery