import { View, Text, TextInput } from "react-native";
const MoneyReceiptInput = ({mrtitle,mrplaceholder,mricon,value,handleChange})=>{
    return <>
    <View style={{marginTop:10}}>

    <View style={{flexDirection:"row",borderColor: '#cccccc',borderWidth:1,borderRadius:8}} >
      <View style={{flex:1,paddingHorizontal:5, flexDirection:"row",alignItems:"center",borderColor: '#cccccc',borderRightWidth:1}} >
        <Text>{mrtitle}</Text>
      </View>
      <View style={{flex:2,paddingHorizontal:5,flexDirection:"row",alignItems:"center",justifyContent:'space-between'}}>
        <TextInput style={{fontSize:16}} placeholder={mrplaceholder}  value={value} onChangeText={handleChange} />
        {mricon}

      </View>

    </View>
    </View>
    </>


  }
  export default MoneyReceiptInput