const { API_URL } = require("../constant/Path")
import _FetchApi from "./FetchService"

export const LOGIN_SERVICE = (options) => {
    return _FetchApi("POST",`${API_URL}logincheck`,options,{})
}
export const LOGIN_VERIFY_SERVICE = (options)=>{
    return _FetchApi("POST",`${API_URL}verifylogin`,options,{})
}
export const ADD_QUOTATION_SERVICE=(options)=>{
    return _FetchApi("POST",`${API_URL}addQuotation`,options,{})
}
export const SAVE_VENDOR_SERVICE = (options)=>{
    return _FetchApi("POST",`${API_URL}saveVendor`,options,{})
}

export const GET_VENDOR_SERVICE = (options)=>{
    return _FetchApi("POST",`${API_URL}getVendor`,options,{})
    //options = sessToken
}