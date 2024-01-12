import { View, Text, TextInput, KeyboardAvoidingView } from "react-native"

const BillInput = ({Btitle,Bplaceholder,Bicon,handleChange,value})=>{
    return <>
    <View style={{marginTop:10}}>

    <View style={{flexDirection:"row",borderColor: '#cccccc',borderWidth:1,borderRadius:8}} >
      <View style={{flex:1,paddingHorizontal:5, flexDirection:"row",alignItems:"center",borderColor: '#cccccc',borderRightWidth:1}} >
        <Text>{Btitle}</Text>
      </View>
      <View style={{flex:2,paddingHorizontal:5,flexDirection:"row",alignItems:"center",justifyContent:'space-between'}}>
        <KeyboardAvoidingView>
        <TextInput onChangeText={handleChange} value= {value} placeholder={Bplaceholder} enterKeyHint="next" style={{fontSize:16}} />
        </KeyboardAvoidingView>
        {Bicon}

      </View>

    </View>
    </View>
    </>


  }
  export default BillInput