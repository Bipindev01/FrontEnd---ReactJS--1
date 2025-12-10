const Greeting = () => {

    const date = new Date().toDateString()
    const handleClick = () => {
        console.log("Button clicked!")
    }

    return (
        <div>
            <h1>Greetings from Cafe</h1>
            <h2>Todays date is {date}</h2>
            <button onClick={handleClick}>Click me</button>
        </div>
    )
}

export default Greeting