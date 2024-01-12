import DocumentPicker from 'react-native-document-picker'
const  OpenDocument = async()=>{
const doc =await DocumentPicker.pick({presentationStyle:"fullScreen",includeBase64:true})
return doc
}
export default OpenDocument