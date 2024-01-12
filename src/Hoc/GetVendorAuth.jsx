import AsyncStorage from "@react-native-async-storage/async-storage"
const { GET_VENDOR_SERVICE } = require("../service/apis")
import { useContext, useEffect, useState } from "react"
import { sessionnAuth } from "../context/globelContexter"


export const GetVendorAuth = (Oldcomponent) => {
    console.log(Oldcomponent)


    return NewComponent = ({navigation}) => {

        const [isvalid, setValid] = useState(false)
        const { checkSession } = useContext(sessionnAuth)


        useEffect(() => {
            fetchSessionAuth()
        }, [])
        const fetchSessionAuth = async () => {
            try {
                const data = await AsyncStorage.getItem("SESSION_DATA")
                const ndata = JSON.parse(data)
                if (ndata.sessToken) {
                    GET_VENDOR_SERVICE({
                        sessToken: ndata.sessToken
                    }).then((e) => {
                        setValid(true)
                    }).catch(async (err) => {
                        console.log(err)
                        await AsyncStorage.clear()

                        checkSession()
                        setValid(false)

                    })

                }

            } catch (err) {
                console.log(err)
            }
        }
        return <>

            {
                isvalid ? <Oldcomponent navigation={navigation} /> : null
            }</>
    }
}

