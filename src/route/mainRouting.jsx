import { useContext } from "react"
import GlobelContexterProvider from "../context/providerGlobalContexter"
import DrawerNavigation from "./DrawerNavigation"
import StackNavigation from "./stackRoute"
import { GlobelContexter } from "../context/globelContexter"
const MainRouting = () => {
    const {sessToken}=useContext(GlobelContexter)


    return <>

{
    sessToken ?<DrawerNavigation/> :<StackNavigation/>
}




    </>
}
export default MainRouting