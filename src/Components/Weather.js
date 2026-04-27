import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Weather() {
    const [weatherData, setWeatherData] = useState(null);
    const [country, setCountry] = useState('');
    const [temp, setTemp] = useState(0);
    const [pres, setPres] = useState(0);
    const [hum, setHum] = useState(0);
    const [description, setDescription] = useState(null);
    const [city, setCity] = useState('LONDON'); // State for the city input
    const [inputCity, setInputCity] = useState(''); // State for the input field

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0875464d2686056735f1ee7eabad0d2c&units=metric`);
                setWeatherData(response.data);
                if (response.data?.sys?.country === 'EH') {
                    setCountry('MA');
                } else {
                    setCountry(response.data?.sys?.country);
                }
                setTemp(response.data?.main?.temp);
                setPres(response.data?.main?.pressure);
                setHum(response.data?.main?.humidity);
                setDescription(response.data?.weather[0]?.description);
            } catch (error) {
                console.error('Error fetching data', error);
            }
        };
        fetchWeather();
    }, [city]); // Re-fetch weather data when the city changes

    const handleSubmit = (e) => {
        e.preventDefault();
        setCity(inputCity); // Update the city state with the input value
    };

    if (!weatherData) {
        return <p className="p">Loading ...</p>;
    }

    return (
        <div className="App">
            <h1 className="h1">Demo React Weather !!!</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={inputCity}
                    onChange={(e) => setInputCity(e.target.value)}
                    placeholder="Enter city name"
                />
                <button type="submit">Submit</button>
            </form>
            <img src={`https://flagsapi.com/${country}/flat/64.png`} alt="Country Flag"></img>
            <p className="p">Country: {country}</p>
            <p className="p">Temperature: {temp}</p>
            <p className="p">Pressure: {pres}</p>
            <p className="p">Humidity: {hum}</p>
            <p className="p">Description: {description}</p>
        </div>
    );
}

export default Weather;