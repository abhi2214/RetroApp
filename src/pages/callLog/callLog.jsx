const { View, Text, ScrollView, TouchableOpacity, BackHandler, Alert } = require("react-native")
import styles from './globalStyleV';
import Entypo from 'react-native-vector-icons/Entypo';
import CallLogComponent from './callLogComponent';
import Header from '../../component/header';
import Footer from '../../component/Footer';
import { useState } from 'react';
import DeleteOption from '../../component/DeleteOption';
// import { GetVendorAuth } from '../../Hoc/GetVendorAuth';
const CallLog = ({ navigation }) => {
  const [dlt, dltshow] = useState(false)
  const showdltfn = () => {
    dltshow(true)
  }
  const closedltfn = () => {
    dltshow(false)
  }

  const handlesearch = (e) => {
    console.log(e)
  }
  return (
    <>

      <Header navigation={navigation} searchFn={handlesearch} details={{
        barbtn: {
          visible: true,
        },
        backbtn: {
          visible: false,
        },
        title: {
          visible: false,
          text: "title"
        },
        searchbtn: {
          visible: true
        },
        threedots: {
          visible: true
        }
      }
      } />
      <ScrollView>
        <View style={{ backgroundColor: 'white' }}>
          <View style={styles.outer_border}>
            <View style={styles.input_border}>
              <Text style={styles.input_text}>
                Leads
              </Text>
            </View>
            <TouchableOpacity onPress={showdltfn} >
              <Entypo name="dots-three-vertical" size={20} color="black" />
            </TouchableOpacity>
            <DeleteOption visible={dlt} closedlt={closedltfn} />
          </View>
          <CallLogComponent name={'Amit'} city={'Mumbai'} number={'4500'} />
          <CallLogComponent name={'Rakesh'} city={'Kolkata'} number={'5400'} />

        </View>
      </ScrollView>
      <Footer navigation={navigation} />
    </>
  )
}



// export default GetVendorAuth(CallLog)
export default CallLog