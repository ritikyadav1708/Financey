const Button = ({title , type="button", onClick})=>{
    return(
        <button onClick={onClick}>{title}</button>
    )
}

export default Button;