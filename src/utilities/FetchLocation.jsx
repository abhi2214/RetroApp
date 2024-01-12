import Geolocation from 'react-native-geolocation-service'
import { useEffect } from "react"
import { PermissionsAndroid } from "react-native"

//call define getloc function in parent component and return value

const FetchLocation = ({getloc}) => {
    useEffect(() => {
        lction()
    })
    const lction = async () => {
        try {
            const permission = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION)
            if (permission === PermissionsAndroid.RESULTS.GRANTED) {
                Geolocation.getCurrentPosition((e) => {
                    getloc(e)
                }, (error) => {
                    console.log(error)
                    


                },
                    { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 })

            }
            else {
                console.log("Location Permission denied")
                
            }
        }
        catch (e) {
            console.log(e)
        }
    }
}
export default FetchLocation