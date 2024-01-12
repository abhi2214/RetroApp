import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import BarIcon from "react-native-vector-icons/FontAwesome"
import ThreeDots from "react-native-vector-icons/SimpleLineIcons"
import SearchIcon from "react-native-vector-icons/AntDesign"
import Arrowback from "react-native-vector-icons/Ionicons"
import { useNavigation } from "@react-navigation/native"
import { useState, useRef } from "react"
import { TextInput } from "react-native-gesture-handler"



const Header = ({ navigation, details, searchFn }) => {
  const [inptval, setinptval] = useState(null)
  const [searchToggle, setSearchToggle] = useState(false)


  const navgte = useNavigation()


  const emptyval = () => {
    setinptval(null)
    searchFn("")
  }
  const setinptvalue = (e) => {
    setinptval(e)
    searchFn(e)

  }

  return (
    <View style={{ backgroundColor: "#173144" }}>
      <View style={custstyle.headercontainer}>

        <View>
          <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
            {
              details.barbtn.visible ? (
                <TouchableOpacity onPress={() => navigation.openDrawer()}>
                  <BarIcon name={'bars'} size={25} color={'white'} />
                </TouchableOpacity>
              ) : null
            }

            {
              details.backbtn.visible ? (
                <TouchableOpacity onPress={() => navgte.goBack()} >


                  <Arrowback name={"arrow-back"} color={'white'} size={25} />
                </TouchableOpacity>
              ) : null
            }



            {
              details.title.visible ? (
                <Text style={{ color: "white", fontSize: 20 }} >{details.title.text}</Text>
              ) : null

            }
          </View>
        </View>


        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          {
            details.searchbtn.visible ? (
              <TouchableOpacity onPress={() => setSearchToggle(!searchToggle)}>
                <SearchIcon name={"search1"} color={searchToggle ? "#FF453A" : "white"} size={25} />
              </TouchableOpacity>

            ) : null
          }

          {
            details.threedots.visible ? (
              <TouchableOpacity>
                <ThreeDots name={"options-vertical"} color={"white"} size={20} />
              </TouchableOpacity>
            ) : null
          }

        </View>
      </View >

      {
        searchToggle ? (<View style={{ marginVertical: 5, flexDirection: "row", borderRadius: 10, backgroundColor: "white", marginHorizontal: 10, alignItems: "center", paddingHorizontal: 5 }}>
          <TextInput onChangeText={details.searchbtn.visible ? (e) => setinptvalue(e) : null} value={inptval} placeholder="Search" style={{ marginHorizontal: 10, flex: 2 }} />
          <TouchableOpacity onPress={() => emptyval()}>
            <SearchIcon name={"close"} size={20} color={"black"} />
          </TouchableOpacity>
        </View>) : null
      }
    </View>
  )
}
const custstyle = StyleSheet.create({
  headercontainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: "#173144"
  }
})
export default Header