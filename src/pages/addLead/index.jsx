import { View, StyleSheet, ScrollView, Image, KeyboardType, Alert } from "react-native";
import Header from "../../component/header";
import InputFeild from "../../component/text_field";
import CustomButton from "../../component/button";
import GlobalStyles from "../../assets/styles/globalStyles";
import Footer from "../../component/Footer";
import { Component } from "react";
import  { DilogBoxAlert } from "../../component/DilogBoxAlert";

import Toast from "react-native-toast-message";
import RegexValidation from "../../Helpers/RegexValidation";

const img = require('../../assets/images/logoMan.png')


class AddLead extends Component {
    constructor(props){
        super(props)
        this.state = {
            formData : {
                name: null,
                emailAddress : null,
                phoneNumber1: null,
                phoneNumber2: null,
                from : null,
                to: null,
                address : null,
                remark : null,
                price : null
            },
            flag : false,
            data: {}
        }
    }
    handleChange = (e, name) => {
        this.setState({
            formData: {
                ...this.state.formData,
                [name] : e
            }
        })
    }

    handlesearch=(e)=>{
        console.log(e)
    }
    handleSubmit = () => {
        const { formData } = this.state;
        if(!this.state.formData.name){
            DilogBoxAlert("Warning !!","Name is required")
            this.setState({
                flag:false
            })
        }
        else if( ! RegexValidation.emailValidate(this.state.formData.emailAddress)){
            DilogBoxAlert("Warning","Email is invalid")
            this.setState({
                flag:false
            })
        }
        else if(!this.state.formData.phoneNumber1){
            DilogBoxAlert("Warning !!","Phone number is required")
            this.setState({
                flag:false
            })
        }

       else  if( ! RegexValidation.phoneValidate(this.state.formData.phoneNumber1)){
            DilogBoxAlert("Warning","Phone number1 is invalid")
            this.setState({
                flag:false
            })
    }
  else  if( ! RegexValidation.phoneValidate(this.state.formData.phoneNumber2)){
        DilogBoxAlert("Warning","Phone number2 is invalid")
        this.setState({
            flag:false
        })
}

else if(this.state.formData.phoneNumber1== this.state.formData.phoneNumber2){
    DilogBoxAlert("Warning","Both phonenumber can not be same . Please choose antother number")
    this.setState({
        flag:false
    })
}

   
    else if(!this.state.formData.from){
        DilogBoxAlert("Warning !!","'From' field is required")
        this.setState({
            flag:false
        })
    }
    else if(!this.state.formData.to){
        DilogBoxAlert("Warning !!","'To' field is required")
        this.setState({
            flag:false
        })
    }
    else if(!this.state.formData.address){
        DilogBoxAlert("Warning !! ", "Address is required")
        this.setState({
            flag:false
        })
    }
    else if(!this.state.formData.remark){
        DilogBoxAlert("Warning !!","'Remarks' is required")
        this.setState({
            flag:false
        })
    }
    else if(!this.state.formData.price){
        DilogBoxAlert("Warning !!","Price is required")
        this.setState({
            flag:false
        })
    }
    else {
        this.setState({
            flag:true
        })
        
if(this.state.flag){
//........
console.log("ok")
}
    }   
        this.setState(
            {
                flag: true,
                data: { ...formData }, 
            },
            () => {
                // After saving, reset form fields
                this.setState({
                    formData: {
                        name: null,
                        emailAddress : null,
                        phoneNumber1: null,
                        phoneNumber2: null,
                        from : null,
                        to: null,
                        address : null,
                        remark : null,
                        price : null
                    },
                });
            }
        );    
            
      
        

    }   
    render() {
        console.log(this.state.data)
        const {formData} = this.state
        const { handleChange, handleSubmit,handlesearch } = this
        const { navigation } = this.props
        return (
        
            <View style={GlobalStyles.container}>

                <Header navigation={navigation}  details={{
                    barbtn: {
                        visible: false,
                    },
                    backbtn: {
                        visible: true,
                    },
                    title: {
                        visible: true,
                        text: "Add Lead"
                    },
                    searchbtn: {
                        visible: false
                    
                    },
                    threedots: {
                        visible: false
                    }
                }
                
                } />

<Toast/>


                <ScrollView style={{ paddingHorizontal: 10, marginVertical: 15 }} >
                    <View style={CustomStyles.image_section}>
                        <Image source={img} />
                    </View>
                    <View >
                        <View style={CustomStyles.input_feild}>
                            <InputFeild 
                            name={'name'}
                            value={formData.name}
                            placeholder={'Name'}
                            handleChange={handleChange}
                            />
                        </View>
                        <View style={CustomStyles.input_feild}>
                            <InputFeild 
                            name={'emailAddress'}
                            placeholder={'Email Address'}
                            value={formData.emailAddress}
                            handleChange={handleChange}
                            />
                        </View>
                        <View style={CustomStyles.input_feild}>
                            <InputFeild
                            name={'phoneNumber1'}
                            placeholder={'Phone Number 1'}
                            value={formData.phoneNumber1}
                            handleChange={handleChange}
                            type={"phone-pad"}
                            />
                        </View>
                        <View style={CustomStyles.input_feild} >
                            <InputFeild
                            name={'phoneNumber2'}
                            placeholder="Phone Number 2"
                            value={formData.phoneNumber2}
                            handleChange={handleChange}
                            type={"phone-pad"}
                            />
                        </View>
                        <View style={[CustomStyles.input_two_feild, CustomStyles.input_feild]}>
                            <View style={CustomStyles.input_small}>
                                <InputFeild
                                name={'from'}
                                placeholder={'From'}
                                value={formData.from}
                                handleChange={handleChange}
                                />
                            </View>
                            <View style={CustomStyles.input_small}>
                                <InputFeild
                                name={'to'}
                                placeholder={'To'}
                                value={formData.to}
                                handleChange={handleChange}
                                />
                            </View>
                        </View>
                        <View style={CustomStyles.input_feild}>
                            <InputFeild
                            name={'address'}
                            placeholder={'Address'}
                            value={formData.address}
                            handleChange={handleChange}
                            />
                        </View>
                        <View style={CustomStyles.input_feild}>
                            <InputFeild
                            name={'remark'}
                            placeholder={'Remark'}
                            value={formData.remark}
                            handleChange={handleChange}
                            />
                        </View>
                        <View style={CustomStyles.input_feild}>
                            <InputFeild
                            name={'price'}
                            placeholder={'Price'}
                            value={formData.price}
                            handleChange={handleChange}
                            />
                        </View>
                    </View>
                    <CustomButton placeholder={'Submit'} onPressFn={() => handleSubmit()} />
                </ScrollView>
                <Footer navigation={navigation} />


            </View>
        )
    }
}

const CustomStyles = StyleSheet.create({
    input_feild: {
        marginTop: 15,
        borderRadius: '5',

    },
    input_two_feild: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    input_small: {
        width: '49%'
    },
    image_section: {
        alignItems: 'center',
        paddingTop: 20,
    }
})


export default AddLead
