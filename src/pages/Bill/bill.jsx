import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Alert } from "react-native"
import Ionicons from 'react-native-vector-icons/AntDesign';
import Header from "../../component/header";
import CustomButton from "../../component/button";
import SearchIcon from 'react-native-vector-icons/EvilIcons'
import CalenderIcon from 'react-native-vector-icons/AntDesign'
import { useState } from "react";
import BillInput from "./billInputField";
import { DilogBoxAlert } from "../../component/DilogBoxAlert";


const Bill = ({navigation}) => {
       
  const [data, setData] = useState([])
  const [formData , setFormData] = useState ([{
        
         name: null,
         address: null,
         date: null,
         billNumber: null,
         lrNumber: null,
         package: null,
         moveFrom: null,
         moveTo: null,

  }]
  )
   
  const handleInputChange = (fieldName, value) => {
    
    setFormData({
      ...formData,
      [fieldName]: value,
    });
    
  };
 
  const handleSubmit =()=>{

 if (!formData.name){
DilogBoxAlert("Error","Name Is Required")
}
else if (!formData.address){
DilogBoxAlert("Error","Address Is Required")
}
else if (!formData.date){
DilogBoxAlert("Error","Date Is Required")
}

else if (!formData.billNumber){
DilogBoxAlert("Error","Bill Number Is Required")
}
else if (!formData.lrNumber){
  DilogBoxAlert("Error","LR Number Is Required")
  }
  else if (!formData.package){
    DilogBoxAlert("Error","Package Is Required")
    }
else if (!formData.moveFrom){
DilogBoxAlert("Error","Move From  Is Required")
}
else if (!formData.moveTo){
DilogBoxAlert("Error","Move To Is Required")
}




    setData([...data,formData])
   setFormData({
    name: null,
    address: null,
    date: null,
    billNumber: null,
    lrNumber: null,
    package: null,
    moveFrom: null,
    moveTo: null,
   })
    
  }
  console.log('AllData', data)
  

    return <>
    
      <Header navigation={navigation} details={{
        barbtn: {
          visible: false,
        },
        backbtn: {
          visible: true,
        },
        title: {
          visible: true,
          text: "Bill"
        },
        searchbtn: {
          visible: false
        },
        threedots: {
          visible: false
        }
      }
      } />

     <View style={{flex:1}} >
     <ScrollView >
        <View style={{paddingHorizontal:15}}>
     <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",paddingHorizontal:10,borderRadius:8,marginTop:10,backgroundColor:"#D7D2D24A"}}>
                <TextInput placeholder="LR Number" />
                <SearchIcon name={'search'} size={18}/>
              </View>


           <BillInput   Btitle={'Full Name'}  value={formData.name}   handleChange={(text) => handleInputChange('name', text)} Bplaceholder={"Please Enter Full Name"}/>
           <BillInput   Btitle={'Address'} value={formData.address} handleChange={(text) =>handleInputChange('address' , text)} Bplaceholder={"Enter Address"}/>
           <BillInput   Btitle={'Date'} binputType={""} Bplaceholder={"28/10/2023"} value={formData.date}  handleChange={(text) =>handleInputChange('date',text)}  Bicon={<CalenderIcon name={'calendar'}/>}/>
           <BillInput   Btitle={'Bill No.'} value={formData.billNumber} handleChange={(text) =>handleInputChange('billNumber', text)} Bplaceholder={"Enter Bill Number"}/>
           <BillInput   Btitle={'LR Number'} Bplaceholder={"Enter LR Number"} value={formData.lrNumber} handleChange={(text) =>handleInputChange('lrNumber', text)}/>


            <View style={{ borderWidth: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderRadius: 8, marginTop: 10, paddingHorizontal: 10,  height: 52, borderColor: "#cccccc" }}>


                <View>
                    <Text style={{ color: "black", fontSize: 16 }}>Package Details  </Text>
                </View>
                <View>
                    <Ionicons name="caretdown" size={16} />
                </View>

            </View>


           <BillInput   Btitle={'Package'}  value={formData.package}   handleChange={(text) => handleInputChange('package', text)} Bplaceholder={"Enter Package"}/>
           <BillInput   Btitle={'Moving From'}  value={formData.moveFrom}   handleChange={(text) => handleInputChange('moveFrom', text)} Bplaceholder={"Enter origine Address"}/>
           <BillInput   Btitle={'Moving To'}  value={formData.moveTo}   handleChange={(text) => handleInputChange('moveTo', text)} Bplaceholder={"Enter Designationn Address"}/>
           </View>


           <View style={{height:1,borderColor:"#cccc",borderWidth:0.5,marginTop:10}}></View>
<View style={{paddingHorizontal:15}}>
            <View>

                <View style={{ flexDirection: "row", gap: 5, borderColor: "#888585", marginTop: 20, height: 48, alignItems: "center", }}>
                    <TouchableOpacity style={{ flex: 4, borderColor: "gray", borderWidth: 1, paddingVertical: 10, paddingHorizontal: 5, borderRadius: 8 }}>

                        <Text style={{ color: "black", fontSize: 17 }}>Particulars</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{  borderColor: "#888585", borderWidth: 1, paddingHorizontal: 10, paddingVertical: 10, borderRadius: 8 }}>
                        <Text style={{ color: "#FF453A" }} >INR</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{ flex: 1, justifyContent: "center", flexDirection: "row" }} ><Ionicons color={"#FF453A"} size={25} name="delete" /></TouchableOpacity>
                </View>



            </View>



            <View>


                <View style={{ marginVertical: 10, flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ fontSize: 20,fontWeight:700, color: "#173144" }}>  + ADD MORE</Text>
                </View>
            </View>


            <View>


                <View style={{  marginTop: 20 }}>
                    <Text style={{ fontSize: 20, color: "#000000",fontWeight:700 }}>Add Stamp & Signature</Text>
                </View>
            </View>


            <View  style={{marginVertical:10}} >
            <CustomButton placeholder={'Submit'} onPressFn={handleSubmit} />
            </View>
            </View>
        </ScrollView>

     </View>
    </>
}





export default Bill