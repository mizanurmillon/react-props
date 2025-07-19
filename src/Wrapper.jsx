function Wrapper({children, color="red"}) {
    return (
        <div style={{border: "1px solid red", padding: "1rem", margin: "1rem",color: color,width: "50%"}}>
            {children}
        </div>
    )
}

export default Wrapper