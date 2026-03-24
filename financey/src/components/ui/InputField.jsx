const InputField =  ({label , placeholder , type="text"})=>{
    return (
        <div className="">
        <label>{label}</label>
        <input type={type} placeholder={placeholder}/>
        </div>
    )
}
export default InputField;