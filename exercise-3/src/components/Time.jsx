function Time() {
    let date = new Date().toLocaleString() + "";
    
    return(
        <h2>
            {date.slice(date.indexOf(" "))}
        </h2>
    );
}

export default Time;