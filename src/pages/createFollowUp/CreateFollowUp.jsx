const { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet } = require("react-native")
import Closebtn from 'react-native-vector-icons/AntDesign'
import ClockIcon from 'react-native-vector-icons/Feather'
import Checkbtn from "react-native-vector-icons/AntDesign"
import AddBtn from 'react-native-vector-icons/MaterialIcons'
import AddNotification from '../../component/AddNotification'
import { useState } from 'react'

const CreateFollowUp = () => {
    const [notification,setnotification]=useState(false)
    const [toggle, switchToggle] = useState(false)
    const toggleswitch = () => { 

        switchToggle(!toggle)
    }

    const addnotifcnfn=()=>{
        setnotification(true)
    }
    const closenotificationpnl=()=>{
        setnotification(false)
    }
    return <View>
        <ScrollView>
            <View style={{marginTop:10, flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20 }}>
                <TouchableOpacity>
                    <Text >
                        <Closebtn name="close" size={25} color={"black"} />
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text>
                        <Checkbtn name="check" color={"black"} size={25} />
                    </Text>
                </TouchableOpacity>

            </View>

            <View style={{ marginTop: 9 }}>
                <Text style={{ textAlign: "center", color: "#000000", fontSize: 16 }}>Meeting With (Customer name)</Text>
            </View>




            <View style={{ marginTop: 40 }}>
                <Text style={custstyle.border1px}> </Text>
                <View>
                    <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 5, justifyContent: "space-between", paddingHorizontal: 20 }} >
                        <View style={{ flexDirection: "row", gap: 5 }}>
                            <ClockIcon name={"clock"} size={20} color={'black'} />
                            <Text style={{ fontSize: 16, color: "black", fontWeight: 400 }}>All Day</Text>

                        </View>
                        <Switch
                            trackColor={{ false: '#D9D9D9', true: '#D9D9D9' }}
                            thumbColor={'#000000'}
                            onValueChange={toggleswitch}
                            value={toggle}
                        />
                    </View>
                    <Text style={custstyle.border1px}> </Text>
                </View>


                <View>
                    <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, justifyContent: "space-between", paddingHorizontal: 40 }} >
                       <Text style={{color:"black"}} >Fri , Aug 25, 2023</Text>
                       <Text style={{color:"black"}} >5 :00 Pm</Text>
                    </View>
                    <Text style={custstyle.border1px}> </Text>
                </View>

                <View>
                    <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, justifyContent: "space-between", paddingHorizontal: 40 }} >
                       <Text style={{color:"black"}} >Fri , Aug 25, 2023</Text>
                       <Text style={{color:"black"}} >5 :00 Pm</Text>
                    </View>
                    <Text style={custstyle.border1px}> </Text>
                </View>


                <TouchableOpacity style={{marginTop:15}} ><Text style={{color:"red" , textAlign:"center"} } >More Options </Text></TouchableOpacity>
            </View>


            {/*  */}


            <View>

                
            <View>
                    <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 5, justifyContent: "space-between", paddingHorizontal: 20 }} >
                        <View style={{ flexDirection: "row", gap: 5 }}>
                            <ClockIcon name={"bell"} size={20} color={'red'} />
                            <Text style={{ fontSize: 16, color: "black", fontWeight: 400 }}>10 MInutes Before </Text>
                        </View>


                        <TouchableOpacity>
                    <Text >
                        <Closebtn name="close" size={25} color={"black"} />
                    </Text>
                </TouchableOpacity>
                       
                    </View>
                    <Text style={custstyle.border1px}> </Text>
                </View>

                <TouchableOpacity onPress={addnotifcnfn} style={{flexDirection:"row",gap:10,justifyContent:"center",marginTop:15}}>
                <AddBtn name="add" size={25} color={"black"} />
                <Text>Add Another Notification </Text>
                </TouchableOpacity>

<AddNotification visible={notification} onclose={closenotificationpnl}/>
            </View>
        </ScrollView>
    </View>
}

const custstyle = StyleSheet.create({
    border1px: {
        height: 1,
        backgroundColor: "#D9D9D9"
    }
})
export default CreateFollowUp