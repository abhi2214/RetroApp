import { View, Text, StyleSheet, TextInput, ScrollView, SafeAreaView } from "react-native";
import Header from "../../component/header";
import GlobalStyles from "../../assets/styles/globalStyles";
import CustomButton from "../../component/button";
import CalenderIcon from 'react-native-vector-icons/AntDesign'
import LocationIcon from 'react-native-vector-icons/Entypo'
import PenIcon from 'react-native-vector-icons/Entypo'
import SearchIcon from 'react-native-vector-icons/EvilIcons'
import { useState } from "react";
import { DilogBoxAlert } from "../../component/DilogBoxAlert";
import MoneyReceiptInput from "./MoneyReceiptField";


const MoneyReceipt = ({navigation}) => {

  const [data, setData] = useState([])
  const [formData , setFormData] = useState ([{
         lrNumber: null,
         receiptNumber: null,
         name: null,
         receiptDate: null,
         receiptAgainst: null,
         billquotationDate: null,
         moveFrom: null,
         moveTo: null,
         selectpaymentType: null,
         receiptAmount: null


  }]
  )
   
  const handleInputChange = (fieldName, value) => {
    setFormData({
      ...formData,
      [fieldName]: value,
    });
  };

  const handleSubmit = () => {
     
      if(!formData.lrNumber){
        DilogBoxAlert("Error","LR Number Is Required")
   }
   else if (!formData.receiptNumber){
    DilogBoxAlert("Error","Receipt Number Is Required")
}
else if (!formData.name){
  DilogBoxAlert("Error","Name Is Required")
}
else if (!formData.receiptDate){
  DilogBoxAlert("Error","Receipt Date Is Required")
}
else if (!formData.receiptAgainst){
  DilogBoxAlert("Error","Receipt Against Is Required")
}
else if (!formData.billquotationDate){
  DilogBoxAlert("Error","Bill Quotation Date Is Required")
}
else if (!formData.moveFrom){
  DilogBoxAlert("Error","Move From  Is Required")
}
else if (!formData.moveTo){
  DilogBoxAlert("Error","Move To Is Required")
}
else if (!formData.selectpaymentType){
  DilogBoxAlert("Error","Select Payment Type Is Required")
}
else if (!formData.receiptAmount){
  DilogBoxAlert("Error","Receipt Amount Is Required")
}

    setData([...data,formData])
    setFormData({
      ...formData,
      lrNumber: null,
         receiptNumber: null,
         name: null,
         receiptDate: null,
         receiptAgainst: null,
         billquotationDate: null,
         moveFrom: null,
         moveTo: null,
         selectpaymentType: null,
         receiptAmount: null
    })
    
  };
 
  console.log('AllData', data)

 
  return  <>
     
      
      <Header details={{
        barbtn: {
          visible: false,
        },
        backbtn: {
          visible: true,
        },
        title: {
          visible: true,
          text: "Money Receipt"
        },
        searchbtn: {
          visible: false
        },
        threedots: {
          visible: false
        }
      }
      } />

          <ScrollView>
      <View style={GlobalStyles.inner_container}>
        
        
      <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",paddingHorizontal:10,borderRadius:8,marginTop:10,backgroundColor:"#D7D2D24A"}}>
                <TextInput placeholder="LR Number"  value={formData.lrNumber}   onChangeText={(text) => handleInputChange('lrNumber', text)} />
                <SearchIcon name={'search'} size={18}/>
              </View>

              <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",paddingHorizontal:10,borderColor:'black',borderWidth:0.5,borderRadius:8,marginTop:10}}>
                <TextInput placeholder="Receipt Number" value={formData.receiptNumber}  onChangeText={(text) => handleInputChange('receiptNumber', text)} />
                <PenIcon name={'pencil'}/>
              </View>

              <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",paddingHorizontal:10,borderColor:'black',borderWidth:0.5,borderRadius:8,marginTop:10}}>
                <TextInput placeholder="Name" value={formData.name} onChangeText={(text) => handleInputChange('name', text)} />
                
              </View>


              <MoneyReceiptInput mrtitle={'Receipt Date'} value={formData.receiptDate} handleChange={(text) => handleInputChange('receiptDate', text)} mrplaceholder={'26/08/2023'} mricon={<CalenderIcon name={'calendar'}/>}/>
              <MoneyReceiptInput mrtitle={'Receipt Against'} value={formData.receiptAgainst} handleChange={(text) => handleInputChange('receiptAgainst', text)}  mrplaceholder={'Receipt Against'} />
              <MoneyReceiptInput mrtitle={'Bill /Quotation Date'} value={formData.billquotationDate} mrplaceholder={'26/08/2023'} handleChange={(text) => handleInputChange('billquotationDate', text)}   mricon={<CalenderIcon name={'calendar'}/>}/>
              <MoneyReceiptInput mrtitle={'Move From'} value={formData.moveFrom} mrplaceholder={'Enter Origin'} handleChange={(text) => handleInputChange('moveFrom', text)} mricon={<LocationIcon name={"location-pin"} size={15}/>} />
              <MoneyReceiptInput mrtitle={'Move To'} mrplaceholder={'Enter Destination'} value={formData.moveTo} handleChange={(text) => handleInputChange('moveTo', text)} mricon={<LocationIcon name={"location-pin"} size={15}/>} />
              <MoneyReceiptInput mrtitle={'Select Payment Type'} value={formData.selectpaymentType} mrplaceholder={'Select Payment Type'} handleChange={(text) => handleInputChange('selectpaymentType', text)} mricon={<LocationIcon name={"location-pin"} size={15}/>} />
              <MoneyReceiptInput mrtitle={'Receipt Amount'} value={formData.receiptAmount} mrplaceholder={'Enter Receipt Amount'} handleChange={(text) => handleInputChange('receiptAmount', text)} mricon={<LocationIcon name={"location-pin"} size={15}/>} />





              
              <View style={CustomStyles.add_signature}>
                <Text>Add Stamp & Signature</Text>
              </View>

              <View style={{marginBottom:30}}>
              <CustomButton placeholder={"Submit"} onPressFn={handleSubmit} />
              </View>
            
        
      </View>
          </ScrollView>
      
    </>


}

const CustomStyles = StyleSheet.create({
  
  add_signature: {
    marginTop: 20,
    marginBottom: 20
  }

})


export default MoneyReceipt