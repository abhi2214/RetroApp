import { View, Text, StyleSheet, TextInput, ScrollView, Dimensions, TouchableOpacity } from "react-native";
import InputFeild from "../../component/text_field";
import GlobalStyles from "../../assets/styles/globalStyles";
import CustomButton from "../../component/button";
import Header from "../../component/header";
import DynamicIcon from "./Icon";
import SearchIcon from 'react-native-vector-icons/EvilIcons'
import Ionicons from 'react-native-vector-icons/AntDesign';
import AddIcon from 'react-native-vector-icons/Ionicons'
import DropdownIcon from 'react-native-vector-icons/MaterialIcons'
import { useState } from "react";
import { DilogBoxAlert } from "../../component/DilogBoxAlert";
const windowWidth = Dimensions.get('window').width;


const AddInvoice = ({ navigation }) => {
  const [data, setData] = useState([])
  const [formData, setFormData] = useState({
    lrNumber: null,
    invoiceNumber: null,
    date: null,
    partyName: null,
    address: null,
    gstNumber: null,
    stateCode: null,
    vechleNumber: null,
    hsnCode: null,
    moveFrom: null,
    moveTo: null,
    package: null,


  })
  const handleInputChange = (fieldName, value) => {

    setFormData({
      ...formData,
      [fieldName]: value
    })
  }

  const handleSubmit = () => {

 if (!formData.invoiceNumber){
  DilogBoxAlert("Error","Invoice Number Is Required")
}
else if (!formData.date){
DilogBoxAlert("Error","Date Is Required")
}
else if (!formData.partyName){
DilogBoxAlert("Error","Party Name Is Required")
}
else if (!formData.address){
DilogBoxAlert("Error","Address Is Required")
}
else if (!formData.gstNumber){
DilogBoxAlert("Error","GST Number Is Required")
}
else if (!formData.stateCode){
DilogBoxAlert("Error","State Code  Is Required")
}
else if (!formData.vechleNumber){
DilogBoxAlert("Error","Vechle Number Is Required")
}
else if (!formData.hsnCode){
DilogBoxAlert("Error","HSN Code Is Required")
}
else if (!formData.moveFrom){
DilogBoxAlert("Error","Move From Is Required")
}
else if (!formData.moveTo){
  DilogBoxAlert("Error","Move To Is Required")
  }
  else if (!formData.package){
    DilogBoxAlert("Error","Package Is Required")
    }

    setData([...data, formData])
    setFormData({
     
      invoiceNumber: null,
      date: null,
      partyName: null,
      address: null,
      gstNumber: null,
      stateCode: null,
      vechleNumber: null,
      hsnCode: null,
      moveFrom: null,
      moveTo: null,
      package: null,
    })
  }
  console.log('AllData', data)
  return <>

    <View style={{ flex: 1 }}>
      <Header navigation={navigation} details={{
        barbtn: {
          visible: false,
        },
        backbtn: {
          visible: true,
        },
        title: {
          visible: true,
          text: "Add Invoice"
        },
        searchbtn: {
          visible: false
        },
        threedots: {
          visible: false
        }
      }
      } />


      <ScrollView style={GlobalStyles.inner_container}>


        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 10, borderRadius: 8, marginVertical: 10, backgroundColor: "#D7D2D24A" }}>
          <TextInput placeholder= "LR Number"  />
          <SearchIcon name={'search'} size={18} />
        </View>




        <View style={CustomStyles.input_feild}>
          <InputFeild placeholder={'Invoice Number'}
            handleChange={(text) => handleInputChange('invoiceNumber', text)}
            value={formData.invoiceNumber} />
          <DynamicIcon name="edit" size={20} color="black" />
        </View>

        <View style={CustomStyles.input_feild}>
          <InputFeild placeholder={'Date'}
            handleChange={(text) => handleInputChange('date', text)}
            value={formData.date} />
        </View>

        <View style={CustomStyles.input_feild}>
          <InputFeild placeholder={'Party Name'}
            handleChange={(text) => handleInputChange('partyName', text)}
            value={formData.partyName} />
        </View>

        <View style={CustomStyles.input_feild}>
          <InputFeild placeholder={'Address'}
            handleChange={(text) => handleInputChange('address', text)}
            value={formData.address} />
        </View>

        <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>
          <View style={CustomStyles.input_big}>
            <InputFeild placeholder={'GST Number'}
              handleChange={(text) => handleInputChange('gstNumber', text)}
              value={formData.gstNumber} />
          </View>

          <View style={CustomStyles.input_small}>
            <InputFeild placeholder={'State Code'}
              handleChange={(text) => handleInputChange('stateCode', text)}
              value={formData.stateCode} />
          </View>

        </View>

        <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>
          <View style={CustomStyles.input_big}>
            <InputFeild placeholder={'Vechle No'}
              handleChange={(text) => handleInputChange('vechleNumber', text)}
              value={formData.vechleNumber} />
          </View>
          <View style={CustomStyles.input_small}>
            <InputFeild placeholder={'HSN Code'}
              handleChange={(text) => handleInputChange('hsnCode', text)}
              value={formData.hsnCode} />
          </View>
        </View>
        <View>

          <View style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderColor: "#C3C3C3FC", borderWidth: 1, borderRadius: 8, paddingHorizontal: 10, marginVertical: 10 }}>
            <Text style={{ fontWeight: 700 }} >Bill Details</Text>
            <DropdownIcon name={'keyboard-arrow-down'} size={20} />
          </View>

        </View>
        <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>
          <View style={CustomStyles.input_fieldsmall}>
            <Text style={{ borderWidth: 1, padding: 14, borderRadius: 8, fontSize: 14, fontWeight: 400, borderColor: '#C8C8C8' }}>Move From</Text>
          </View>
          <View style={CustomStyles.input_fieldbig}>
            <InputFeild placeholder={'Enter Origin Address'}
              handleChange={(text) => handleInputChange('moveFrom', text)}
              value={formData.moveFrom} />
          </View>

        </View>
        <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>
          <View style={CustomStyles.input_fieldsmall}>
            <Text style={{ borderWidth: 1, padding: 14, borderRadius: 8, fontSize: 14, fontWeight: 400, borderColor: '#C8C8C8' }}>Move To</Text>
          </View>
          <View style={CustomStyles.input_fieldbig}>
            <InputFeild placeholder={'Enter Designationn Address'}
              handleChange={(text) => handleInputChange('moveTo', text)}
              value={formData.moveTo} />
          </View>
        </View>
        <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>
          <View style={CustomStyles.input_fieldsmall}>
            <Text style={{ borderWidth: 1, padding: 14, borderRadius: 8, fontSize: 14, fontWeight: 400, borderColor: '#C8C8C8' }}>Package</Text>
          </View>
          <View style={CustomStyles.input_fieldbig}>
            <InputFeild placeholder={'Number Of Package'}
              handleChange={(text) => handleInputChange('package', text)}
              value={formData.package} />
          </View>
        </View>






        <View style={{ flexDirection: "row", gap: 5, borderColor: "#888585", marginVertical: 20, height: 48, alignItems: "center", }}>
          <TouchableOpacity style={{ flex: 4, borderColor: "gray", borderWidth: 1, paddingVertical: 10, paddingHorizontal: 5, borderRadius: 8 }}>

            <Text style={{ color: "black", fontSize: 17 }}>Particulars</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ borderColor: "#888585", borderWidth: 1, paddingHorizontal: 10, paddingVertical: 10, borderRadius: 8 }}>
            <Text style={{ color: "#FF453A" }} >INR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, justifyContent: "center", flexDirection: "row" }} ><Ionicons color={"#FF453A"} size={25} name="delete" /></TouchableOpacity>
        </View>



        <View style={{ flexDirection: "row", justifyContent: "center", gap: 10, alignItems: "center", marginVertical: 10 }} >
          <AddIcon size={16} color={'black'} name={"add"} />
          <Text style={{ fontWeight: 700, fontSize: 16 }} >ADD MORE</Text>
        </View>

        <View style={{ paddingVertical: 5, marginTop: 10, flexDirection: "row", borderColor: "#C3C3C3FC", borderWidth: 1, paddingHorizontal: 10, borderRadius: 8 }} >
          <View style={{ flexDirection: "row", alignItems: 'center', flex: 1, justifyContent: 'space-between', borderRightColor: "#C3C3C3FC", borderRightWidth: 1, paddingHorizontal: 5 }}>
            <Text style={{ fontSize: 16, fontWeight: 700 }}>CGST</Text>
            <TextInput style={{ borderBottomColor: "black", borderBottomWidth: 1 }} keyboardType="numeric" value="6" />
            <DropdownIcon name={'keyboard-arrow-down'} size={19} />
            <Text style={{ fontSize: 16, fontWeight: 700 }} >%</Text>


          </View>
          <View style={{ flex: 1, paddingHorizontal: 10 }}>
            <TextInput placeholder="Amount" />
          </View>
        </View>

        <View style={{ paddingVertical: 5, marginTop: 10, flexDirection: "row", borderColor: "#C3C3C3FC", borderWidth: 1, paddingHorizontal: 10, borderRadius: 8 }} >
          <View style={{ flexDirection: "row", alignItems: 'center', flex: 1, justifyContent: 'space-between', borderRightColor: "#C3C3C3FC", borderRightWidth: 1, paddingHorizontal: 5 }}>
            <View>
              <Text style={{ fontSize: 16, fontWeight: 700 }}>SGST</Text>
            </View>
            <View style={{ borderBottomColor: "black", borderBottomWidth: 1 }}>
              <TextInput keyboardType="numeric" value="6" />
            </View>
            <View>
              <DropdownIcon name={'keyboard-arrow-down'} size={19} />

            </View>
            <Text style={{ fontSize: 16, fontWeight: 700 }} >%</Text>


          </View>
          <View style={{ flex: 1, paddingHorizontal: 10 }}>
            <TextInput placeholder="Amount" />
          </View>
        </View>

        <View style={{ paddingVertical: 5, marginTop: 10, flexDirection: "row", borderColor: "#C3C3C3FC", borderWidth: 1, paddingHorizontal: 10, borderRadius: 8 }} >
          <View style={{ flexDirection: "row", alignItems: 'center', flex: 1, justifyContent: 'space-between', borderRightColor: "#C3C3C3FC", borderRightWidth: 1, paddingHorizontal: 5 }}>
            <Text style={{ fontSize: 16, fontWeight: 700 }}>IGST</Text>
            <TextInput style={{ borderBottomColor: "black", borderBottomWidth: 1 }} keyboardType="numeric" value="6" />
            <DropdownIcon name={'keyboard-arrow-down'} size={19} />
            <Text style={{ fontSize: 16, fontWeight: 700 }} >%</Text>


          </View>
          <View style={{ flex: 1, paddingHorizontal: 10 }}>
            <TextInput placeholder="Amount" />
          </View>
        </View>


        <View>
          <Text style={{ fontWeight: 700, fontSize: 19, color: "black", marginTop: 15 }}>
            Add Stamp & Signature
          </Text>
        </View>

        <View style={{ marginVertical: 40 }}>
          <CustomButton placeholder={'Submit'} onPressFn={handleSubmit} />
        </View>
      </ScrollView>


    </View>

  </>
}


const CustomStyles = StyleSheet.create({
  input_search: {
    backgroundColor: "#D7D2D24A",

    borderRadius: 8,
    border: 1

  },

  input_feild: {
    marginBottom: 12,

  },
  input_two_feild: {
    flexDirection: 'row',
    gap: 10

  },
  input_big: {
    flex: 3
  },

  input_small: {
    flex: 2
  },
  input_fieldsmall: {
    width: '35%'
  },
  input_fieldbig: {
    width: '62%'
  },
  input_pinr: {
    flexDirection: 'row'

  },
  input_bigperticular: {
    width: '35%'
  },
  input_smallinr: {
    width: '20%',
    marginLeft: 20

  }
})

export default AddInvoice
