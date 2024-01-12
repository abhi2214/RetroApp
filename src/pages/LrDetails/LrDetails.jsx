import { ScrollView, Text, View } from "react-native"
import Icon from 'react-native-vector-icons/AntDesign';
import PenIcons from 'react-native-vector-icons/Entypo';
import Truckiconn from 'react-native-vector-icons/Feather';
import Fontistos from 'react-native-vector-icons/Fontisto'
import LocationIcon from 'react-native-vector-icons/Entypo'
import CalenderIcons from 'react-native-vector-icons/AntDesign'
import Header from "../../component/header";
import CustomButton from "../../component/button";
import Dropdown from "../../component/Dropdown"
import LrInputField from "../../component/LrInputField";
import Footer from "../../component/Footer";
import { useState } from "react";
import { DilogBoxAlert } from "../../component/DilogBoxAlert";

const LrDetails = ({ navigation }) => {
    const [data, setData] = useState([])
    const [formData, setFormData] = useState([{

        // LR Details

        lrNumber: null,
        pickupFrom: null,
        deliverTo: null,
        vehicleNumber: null,
        lrDate: null,

        // Move From
        consignorName: null,
        consignorPhone: null,
        consignorAddress: null,

        // Move To
        consignorName: null,
        consignorPhone: null,
        consignorAddress: null,

        // Package Details 

        package: null,
        description: null,
        remark: null,
        // Payment Details

        freightBilled: null,
        freightPaid: null,
        freightPay: null,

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
       else if (!formData.pickupFrom){
        DilogBoxAlert("Error","Pickup From Is Required")
    }
    else if (!formData.deliverTo){
      DilogBoxAlert("Error","DeliverTo Is Required")
    }
    else if (!formData.vehicleNumber){
      DilogBoxAlert("Error","Vehicle Number  Is Required")
    }
    else if (!formData.lrData){
      DilogBoxAlert("Error","LR Date Is Required")
    }
    else if (!formData.consignorName){
      DilogBoxAlert("Error","Consingnor Name Is Required")
    }
    else if (!formData.consignorPhone){
      DilogBoxAlert("Error","Consingnor Phone  Is Required")
    }
    else if (!formData.consignorAddress){
      DilogBoxAlert("Error","Consingnor Address To Is Required")
    }
    else if (!formData.consignorName){
        DilogBoxAlert("Error","Consingnor Name Is Required")
      }
      else if (!formData.consignorPhone){
        DilogBoxAlert("Error","Consingnor Phone  Is Required")
      }
      else if (!formData.consignorAddress){
        DilogBoxAlert("Error","Consingnor Address To Is Required")
      }
    else if (!formData.package){
      DilogBoxAlert("Error","Select Payment Type Is Required")
    }
    else if (!formData.description){
      DilogBoxAlert("Error","Receipt Amount Is Required")
    } 
    else if (!formData.remark){
        DilogBoxAlert("Error","Consingnor Name Is Required")
      }
      else if (!formData.freightBilled){
        DilogBoxAlert("Error","Freight Billed Is Required")
      }
      else if (!formData.freightPaid){
        DilogBoxAlert("Error","Freight Paid To Is Required")
      }
    else if (!formData.freightPay){
      DilogBoxAlert("Error","Freight Pay Type Is Required")
    }
   
        setData([...data, formData])

        setFormData({
            ...formData,
            lrNumber: null,
            pickupFrom: null,
            deliverTo: null,
            vehicleNumber: null,
            lrDate: null,

            // Move From
            consignorName: null,
            consignorPhone: null,
            consignorAddress: null,

            // Move To
            consignorName: null,
            consignorPhone: null,
            consignorAddress: null,

            // Package Details 

            package: null,
            description: null,
            remark: null,
            // Payment Details

            freightBilled: null,
            freightPaid: null,
            freightPay: null,


        })
    }; 
console.log('AllData', data)


    return <View style={{ flex: 1 }}>
        <>
            <Header navigation={navigation} details={{
                barbtn: {
                    visible: false,
                },
                backbtn: {
                    visible: true,
                },
                title: {
                    visible: false,
                    text: "title"
                },
                searchbtn: {
                    visible: false
                },
                threedots: {
                    visible: true
                }
            }
            } />

            <ScrollView>


                <Dropdown border={true} title={"LR (Lorry Receipt) Details "} content={<>

                    <LrInputField title={"LR Number"} 
                     value={formData.lrNumber}
                     handleChage={(text) => handleInputChange('lrNumber', text)} placeholder={"Enter LR Number"} icon={<Text> <PenIcons size={14} name="pencil" /></Text>} />
                    <LrInputField title={"Pick up from"} value={formData.pickupFrom} handleChange={(text) => handleInputChange('pickupFrom', text)} placeholder={"Enter Pickup Location"} icon={<Text> <LocationIcon size={14} name="location-pin" /></Text>} />
                    <LrInputField title={"Deliv1er To "} value={formData.deliverTo} handleChange={(text) => handleInputChange('deliverTo', text)} placeholder={"Enter Delivery Location"} icon={<Text> <LocationIcon size={14} name="location-pin" /></Text>} />
                    <LrInputField title={"Vehicle  Number "} value={formData.vehicleNumber} handleChange={(text) => handleInputChange('vehicleNumber', text)} placeholder={"Enter Vehicle No"} icon={<Text> <Fontistos name="truck" /></Text>} />
                    <LrInputField title={"LR Date "} value={formData.lrData} handleChage={(text) => handleInputChange('lrDate', text)} placeholder={"26/08/2023 "} icon={<Text> <CalenderIcons name="calendar" size={14} /></Text>} />
                </>} />

                <Dropdown title={"Move From "} content={<>
                    <LrInputField title={"Consignor name"}  value={formData.consignorName} handleChange={(text) => handleInputChange('consignorName', text)} placeholder={"Enter Consignor Name"} />
                    <LrInputField title={"Consignor Phone"} value={formData.consignorPhone} handleChange={(text) => handleInputChange('consignorPhone', text)} placeholder={"Enter Consignor Name"} />
                    <LrInputField title={"Consignor Address "} value={formData.consignorAddress} handleChange={(text) => handleInputChange('consignorAddress', text)} placeholder={"Enter Consignor Address "} />
                </>} border={true} />

                <Dropdown title={"Move To"} content={<>
                    <LrInputField title={"Consignor name"} value={formData.consignorName} handleChange={(text) => handleInputChange('consignorName', text)} placeholder={"Enter Consignor Name"} />
                    <LrInputField title={"Consignor Phone"} value={formData.consignorPhone}  handleChange={(text) => handleInputChange('consignorPhone', text)} placeholder={"Enter Consignor Name"} />
                    <LrInputField title={"Consignor Address "} value={formData.consignorAddress} handleChange={(text) => handleInputChange('consignorAddress', text)} placeholder={"Enter Consignor Address "} />
                </>} border={true} />

                <Dropdown title={"Package Details"} content={<>
                    <LrInputField title={"Package"} value={formData.package} handleChange={(text) => handleInputChange('package', text)} placeholder={"Enter Package"} />
                    <LrInputField title={"Description"} value={formData.description} handleChange={(text) => handleInputChange('description', text)} placeholder={"Enter Description "} />
                    <LrInputField title={"Remark"} value={formData.remark} handleChange={(text) => handleInputChange('remark', text)} placeholder={"Enter Remark  "} />
                </>} border={true} />

                <Dropdown title={"Payment  Details    "} content={<>
                    <LrInputField title={"Freight To Be Billed "} value={formData.freightBilled} handleChange={(text) => handleInputChange('freightBilled', text)} placeholder={"Enter Total Freight in "} />
                    <LrInputField title={"Freight Paid "} value={formData.freightPaid} handleChange={(text) => handleInputChange('freightPaid', text)} placeholder={"Enter Paid Freight in "} />
                    <LrInputField title={"Freight To Pay"} value={formData.freightPay} handleChange={(text) => handleInputChange('freightPay', text)} placeholder={"Enter Freight To Be Paid in  "} />
                </>} border={true} />


                <View>


                    <View style={{ paddingHorizontal: 30, marginTop: 20, marginBottom: 44 }}>
                        <Text style={{ fontSize: 16, fontWeight: 700, color: "black" }}>Add Stamp & Signature</Text>
                    </View>
                </View>






                <View style={{ marginVertical: 20 }}>
                    <CustomButton onPressFn={handleSubmit} placeholder={"Submit"} />
                </View>
            </ScrollView>
            <Footer navigation={navigation} />
        </>
    </View>
}



export default LrDetails