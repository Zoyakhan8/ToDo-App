const Date=()=>{
    const dateString= new 
Date().toLocaleDateString("en-IN", {
        weekday:"long",
        day:"2-digit",
        month:"2-digit",
        year:"numeric"} 
    )
    return(
       <div className="date">
         <h2>{dateString}</h2>
       </div>
    )
}
export default Date;