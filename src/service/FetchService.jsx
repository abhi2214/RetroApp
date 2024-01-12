import axios from "axios";

// axios.interceptors.request.use((config)=>{
//     console.log("on")
//     return config
// })
// axios.interceptors.response.use((response)=>{
//     console.log("off")
//     return response
// })
const _FetchApi  =(method,path,body,header)=>{
    return new Promise((resolve,reject)=>{
        return _handleMethod(method,path,body,header).then((e)=>{
            if(e.data.status==200){
                resolve(e)
            }
            else{
                reject(e.data)
            }
        }).catch((err)=>{
            reject(err)
        })
    })
}

function _handleMethod(method,path,body,header){
    if(method == "POST"){
        return axios({
            method:"POST",
            url:path,
            data:body,
            headers:changeHeaders(header),
            redirect: 'follow'

        })
    }
    else{
        return axios({
            method:"GET",
            url:path
        })
    }
}

function changeHeaders(header){
    return {
        ...header
    }
}
export default _FetchApi