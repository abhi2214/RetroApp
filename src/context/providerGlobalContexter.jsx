
import { useEffect, useState } from "react"
import { GlobelContexter } from "./globelContexter"
import AsyncStorage from "@react-native-async-storage/async-storage"
const GlobelContexterProvider = (props) => {


    const [sessToken, setSessToken] = useState(null)
    const [new_user, setNew_user] = useState(null)
    const [email, setEmail] = useState(null)
    const [name, setName] = useState(null)
    const [ phone,setPhone]=useState(null)

    const contextReaload = async () => {
        try {
            const data = await AsyncStorage.getItem("SESSION_DATA")
            const data_ = JSON.parse(data)
            if (data_) {
                setSessToken(data_.sessToken)
                setNew_user(data_.newUser)
                setEmail(data_.email)
                setName(data_.name)
                setPhone(data_.phone)
            }
            else{
                setSessToken(null)
                setNew_user(null)
                setEmail(null)
                setName(null)
                setPhone(null)

            }
console.log(data_,"provider",new_user)
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        contextReaload()
    }, [])

    const contexterData = {
        sessToken: sessToken,
        name: name,
        email: email,
        new_user: new_user,
        phone:phone,
        setSessToken: (e) => {
            setSessToken(e)
        },
        checkSession: () => {
            contextReaload()
        },
        setNew_user:(e)=>{
setNew_user(e)
        },
        clearContext :()=>{

        }

    }
    return <GlobelContexter.Provider {...props} value={contexterData}></GlobelContexter.Provider>
}
export default GlobelContexterProvider