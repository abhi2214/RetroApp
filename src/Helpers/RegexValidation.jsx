class RegexValidation {
    
    static phoneValidate(phone) {
     return   /^\d{10}$/.test(phone)
        
    }
    static emailValidate(email){
        return /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)
    }
}
export default RegexValidation