import { View, Text, ScrollView } from "react-native"
import AntDesign from 'react-native-vector-icons/AntDesign';
import Header from "../../component/header";
import Footer from "../../component/Footer";


const AddList = () => {
  return (
    <>
      <Header details={{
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
        <View style={{ alignItems: "center", marginTop: 20, left: 10 }}>
          <View style={{ flexDirection: "row" }}>
            <AntDesign name="pluscircle" size={50} color="#173144" /><Text style={{ paddingTop: 15, left: 15, color: '#000', fontSize: 15 }}>Add List</Text>
          </View>
        </View>
      </ScrollView>
      <Footer />

    </>
  )
}

export default AddList