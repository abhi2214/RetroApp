import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import Header from "../../component/header"
import Footer from "../../component/Footer"
import { FlatList, RefreshControl, ScrollView } from "react-native-gesture-handler";
import ThreeDots from 'react-native-vector-icons/Entypo'
import BellIcon from 'react-native-vector-icons/FontAwesome'
import { useState, useEffect } from "react";
import { SwipeListView } from "react-native-swipe-list-view"
import { Dimensions } from "react-native";
import DeleteIcon from 'react-native-vector-icons/AntDesign'
import EmptyNotification from "./EmptyNotification";
import usePushNotification from "../../notification";


const Notification = ({ navigation }) => {


    // Notification Application

    const {
        requestUserPermission,
        getFCMToken,
        listenToBackgroundNotifications,
        listenToForegroundNotifications,
        onNotificationOpenedAppFromBackground,
        onNotificationOpenedAppFromQuit,
    } = usePushNotification();


    useEffect(() => {
        const listenToNotifications = () => {
            try { 
                getFCMToken()
                requestUserPermission();
                onNotificationOpenedAppFromQuit();
                listenToBackgroundNotifications();
                listenToForegroundNotifications();
                onNotificationOpenedAppFromBackground();
            } catch (error) {
                console.log(error);
            }
        };

        listenToNotifications();
    }, []);


    const windowwidth = Dimensions.get("window").width
    const [isRefreshing, isSetRefreshing] = useState(false)
    const [data, setData] = useState([
        {
            id: 1,
            title: "This is a notification!!!!!",
            description: "this is a notification description",
            time: "Just Now"
        },
        {
            id: 2,
            title: "This is a notification",
            description: "this is a notification description",
            time: "Just Now"
        },
        {
            id: 3,
            title: "This is a notification",
            description: "this is a notification description",
            time: "Just Now"
        },
        {
            id: 4,
            title: "This is a notification",
            description: "this is a notification description",
            time: "Just Now"
        }
    ])
    const [previousData, setPreviousData] = useState([...data])

    const refreshing = () => {
        isSetRefreshing(true)
        setTimeout(() => {
            setData(previousData)
            isSetRefreshing(false)
        }, 2000)
    }




    const deleteNotification = (e) => {
        const ndata = data.filter((i) => {
            return i.id != e
        })
        setData(ndata)
    }

    const NotificatoinComponent = ({ title, description, time }) => {
        return <>

            <View style={{ flexDirection: "row", paddingVertical: 10, backgroundColor: "white", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: "#D9D9D9" }}>
                <View style={{ paddingHorizontal: 10 }} >
                    <BellIcon name={"bell"} size={20} color={"#173144"} />
                </View>
                <View style={{ flex: 3 }} >
                    <Text style={{ fontSize: 15, color: "black" }}>
                        {title}
                    </Text>
                    <Text>
                        {description}
                    </Text>
                    <Text>
                        {time}
                    </Text>
                </View>
                <View >
                    <TouchableOpacity><ThreeDots name={'dots-three-vertical'} size={15} /></TouchableOpacity>
                    <Text>2h</Text>
                </View>
            </View>
        </>
    }
    return data && data.length > 0 ? <>
        <View style={{ flex: 1 }} >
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


            <View style={{ margin: 10 }} >
                <Text style={{ color: "black", fontWeight: 700 }} >Today</Text>
            </View>

            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={isRefreshing} enabled={true} onRefresh={refreshing} colors={["darkblue", "orange"]} />
                }
            >

                <SwipeListView
                    data={data}
                    renderItem={({ item }) => {
                        return <NotificatoinComponent title={item.title} description={item.description} time={item.time} />

                    }}
                    renderHiddenItem={(data, rowMap) => (
                        <View style={{ flexDirection: "row", backgroundColor: "#173144", height: '100%', justifyContent: "flex-end", alignItems: "center", width: windowwidth }} >
                            <View style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", width: 50, height: '100%' }}>
                                {/* <Text>{(data.item.id)}</Text> */}
                                <TouchableOpacity onPress={() => deleteNotification(data.item.id)}>
                                    <DeleteIcon name="delete" color="white" size={15} />
                                    {/* <LeftIcon name="arrowleft" color="white" size={15}/> */}
                                </TouchableOpacity>
                            </View>

                        </View>
                    )}
                    leftOpenValue={0}
                    rightOpenValue={-50}
                />
            </ScrollView>

        </View>
        <Footer navigation={navigation} />

    </> : <EmptyNotification />
}
export default Notification