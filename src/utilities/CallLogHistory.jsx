import { useEffect } from "react";
import { PermissionsAndroid } from "react-native";
import CallLogs from 'react-native-call-log'


const CallLogHistory = ({takeDatafn})=>{

    useEffect(()=>{
        callLogAccess()
    },[])
    const callLogAccess = async ()=>{
        try{
            const callPermission = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_CALL_LOG)
            if(callPermission === PermissionsAndroid.RESULTS.GRANTED){
                console.log(CallLogs)
                CallLogs.loadAll().then((e)=>{
                    // console.log(e)  
                    takeDatafn(e)
                })
                
            }
            else{
                console.log("Call Log Permission denied")
            }


        }
        catch(err){
            console.log(err)
        }
    }

   
}

export default CallLogHistory