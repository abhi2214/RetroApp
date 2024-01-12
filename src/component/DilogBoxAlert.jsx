import { ALERT_TYPE, Dialog } from 'react-native-alert-notification';
 const DilogBoxAlert=(title,body)=>{
    Dialog.show({
        type:ALERT_TYPE.DANGER,
        title:title,
        textBody:body,
        button:"ok",
        
    })

}

export {
    DilogBoxAlert
}
