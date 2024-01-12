import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Button } from "react-native";
import Header from "../../component/header";
import InputFeild from "../../component/text_field";
import GlobalStyles from "../../assets/styles/globalStyles";
import CustomButton from "../../component/button";
import BelowIcon from 'react-native-vector-icons/MaterialIcons'
import { useState } from "react";
import DatePicker_ from "../../component/DatePicker_";
import { DilogBoxAlert } from "../../component/DilogBoxAlert";
import RegexValidation from "../../Helpers/RegexValidation";
import { GetVendorAuth } from "../../Hoc/GetVendorAuth";


const PackingList = ({navigation}) => {

  const [showdatepicker,setshowdatepicker]=useState(false)
  const [formdata, setFormdata] = useState([])
  const [data,setdata]=useState({
  name:null,
  phoneNumber:null,
  date:null,
  packingNo:null,
  moveFrom:null,
  moveTo:null,
  vechleNo:null,
  itemName:null,
  quantity:null,
  value:null
})
const [flag,setflag]=useState(false)
  const closedatepicker=(e)=>{
    setshowdatepicker(e)
  }
  const pushdate=(e)=>{
    // console.log(e+"")
    const temp = new Date(e)
    const year = temp.getFullYear()
    const month = temp.getMonth()
    const day = temp.getDate()
    const tm = `${day}/${month}/${year}`
    
    setdata({
      ...data,
      date:tm
    })
    
  }

  const handleChange=(e,name)=>{
    
    setdata({
      ...data,
      [name]:e


    })
    
  }

const handleSubmit = ()=>{

  if(!data.name){
    DilogBoxAlert("Warning !!" , "Name is required")
    setflag(false)

  }
  else if(!data.phoneNumber){
    DilogBoxAlert("Warning", "Phone Number is required")
    setflag(false)
  }
  else if( ! RegexValidation.phoneValidate(data.phoneNumber)){
    DilogBoxAlert("Warning", "Phone number is invalid")
    setflag(false)
  }
  else if(! data.moveTo){
    DilogBoxAlert("Warning !!","Move To is required")
    setflag(false)
  }
  else if(!data.moveFrom){
    DilogBoxAlert("Warning", "Move From is required")
    setflag(false)
  }
  else if(!data.vechleNo){
    DilogBoxAlert("Warning","Vechle Number is required")
    setflag(false)
  }
  else if(!data.itemName){
    DilogBoxAlert("Warning","Item name is required")
    setflag(false)
  }
  else if(!data.quantity){
    DilogBoxAlert("Warning !!","Quantity is required")
    setflag(false)
  }
  else if(!data.value){
    DilogBoxAlert("Warning !!" , "Value is required")
    setflag(false)
  }
  else{
    setflag(true)
  }
  if(flag==true){
    console.log("ok")
    //further code
  }

setFormdata([...formdata,data])
setdata({
  name:null,
  phoneNumber:null,
  date:null,
  packingNo:null,
  moveFrom:null,
  moveTo:null,
  vechleNo:null,
  itemName:null,
  quantity:null,
  value:null
})
 
}
console.log("AllData", formdata)
  
  return <>
  
      <Header  details={{
        barbtn: {
          visible: false,
        },
        backbtn: {
          visible: true,
        },
        title: {
          visible: true,
          text: "Packing List"
        },
        searchbtn: {
          visible: false
        },
        threedots: {
          visible: true
        }
      }
      } />


<DatePicker_ datepickervisibe={showdatepicker} onclose={closedatepicker}datevalue={new Date(  )} setdatevalue={pushdate} />

      <ScrollView style={GlobalStyles.inner_container}>
        <View style={{flexDirection:"row",justifyContent:'space-between',paddingVertical:10,borderBottomColor:"#D7D2D24A",borderBottomWidth:1,marginVertical:10,elevation:5,shadowColor:"#D7D2D24A"}}>
          <Text>
          Customer Details For Packing List
          </Text>
          <View>
            <BelowIcon name={"keyboard-arrow-down"} size={16}/>
          </View>

        </View>
          
          <View style={CustomStyles.input_feild}>
            <InputFeild placeholder={'Name'}
            name={"name"}
            value={data.name}
            handleChange={handleChange} />
          </View>
          <View style={CustomStyles.input_feild}>
            <InputFeild placeholder={'Phone'}
            name={"phoneNumber"}
            value={data.phoneNumber}
            handleChange={handleChange} />
          </View>

          
          <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>
              <View style={CustomStyles.input_big}>
                 <InputFeild placeholder={'Packing No'}
                 value={data.packingNo}
                 name={"packingNo"} handleChange={handleChange}/>
                 
              </View>
              <View style={[CustomStyles.input_small]} onPress={()=>setshowdatepicker(true)} >
                <TouchableOpacity onPress={()=>setshowdatepicker(true)} >
              <TextInput 
            style={{  paddingHorizontal:10,
              borderWidth: 1,
              borderColor: '#cccccc'
              ,borderRadius:8}}
            placeholder={"date"}
            editable={false}
            value={data.date}
            
            
        />
</TouchableOpacity>
                 
              </View>
          </View> 
          <View style={CustomStyles.input_feild}>
            <InputFeild placeholder={'Move From'} 
            value={data.moveFrom}
            name={"moveFrom"} handleChange={handleChange}/>
          </View>
          <View style={CustomStyles.input_feild}>
            <InputFeild 
            placeholder={'Move To'}
            value={data.moveTo}
             name={"moveTo"} 
             handleChange={handleChange} />
          </View>
          <View style={CustomStyles.input_feild}>
            <InputFeild placeholder={'Vechle No'} 
            name={"vechleNo"}
            value={data.vechleNo}
            handleChange={handleChange}/>
          </View>
          <View style={CustomStyles.input_feild}>
            <InputFeild placeholder={'Item/ Particulars Name'} 
            name={'itemName'}
            value={data.itemName}
            handleChange={handleChange} />
          </View>
          
          <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>

              <View style={CustomStyles.input_quantity}>
                 <InputFeild placeholder={'Quantity'} 
                 name={"quantity"}
                 value={data.quantity}
                 handleChange={handleChange}/>
              </View>

              <View style={CustomStyles.input_value}>
                 <InputFeild placeholder={'Value'} 
                 name={"value"}
                 value={data.value}
                 handleChange={handleChange}/>
              </View>
          </View>
          
          
          <View style={CustomStyles.add_signature}>
        <Text>Add Stamp & Signature</Text>
        </View>

          <View style={{marginVertical:10}}>
          <CustomButton placeholder={"Submit"} onPressFn={handleSubmit} />
          </View>
          
      </ScrollView>
      </>

}

const CustomStyles = StyleSheet.create({
  input_search: {
    backgroundColor: 'rgba(215, 210, 210, 0.29)',
    marginBottom: 12,
    borderRadius: 8
  },
  input_feild: {
   marginBottom: 12,
   
  },
  input_two_feild: {
    flexDirection:'row',
    gap:10,
    paddingRight:10
    
  },
  input_big:{
    width: '55%'
  },
  
  input_small: {
    width: '45%'
  },
  input_fieldsmall: {
    width: '35%'
  },
  input_fieldbig:{
    width: '65%'
  },
  add_signature:{
    marginTop:20,
    marginBottom:20
  },



  input_quantity:{
width: '50%'
  },
  input_value:{
    width: '50%'
  }
  



})


export default PackingList