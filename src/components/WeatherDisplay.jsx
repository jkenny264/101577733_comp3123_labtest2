"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getWeather } from "@/services/weatherService";



export default function WeatherDetails() {
    const [weather, setWeather] = useState({});


    const INITIAL_VALUE = "Toronto"

    const onChangeValue = (e) => {
        setCity(e.target.value);
    }

    // const onSubmitForm = (e) => {
    //     e.preventDefault();
    // }

    // const onResetForm = (e) => {
    //     e.preventDefault();
    //     setCity(INITIAL_VALUE);
    // }   

    const [city, setCity] = useState(INITIAL_VALUE);


    useEffect(() => {
    const fetchWeather = async () => {
        try {
        // setLoading(true);
        // setError("");

        const data = await getWeather(city);

        setWeather(data);
        } catch (error) {
        // setError("Unable to fetch users. Please try again.");
        } finally {
        // setLoading(false);
        }
    };

    fetchWeather();
    }, [city]);

    if (!weather.weather) return <p>Loading</p>;





    return (
    <div>

      <div>

        <p>
            Weather Icon: 
            <span>
                <img src= {`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} width="100" />
                
            </span>
        </p>


        <p>
            Weather Location: 
            <span>
                {weather.name}
            </span>
        </p>


        <p>
            Weather Main: 
            <span>
                {weather.weather[0].main}
            </span>
        </p>

        <p>
            Weather Description: 
            <span>
                {weather.weather[0].description}
            </span>
        </p>

        
        <p>
            Weather Temperature: 
            <span>
                {weather.main.temp} °K
            </span>
        </p>


    </div>

    <br></br>

    
    <label htmlFor="city-select">Please select a city:</label>
    <select id="city-select" value={city} onChange={onChangeValue}>
        <option value="Toronto">Toronto</option>
        <option value="Vancouver">Vancouver</option>
        <option value="Montreal">Montreal</option>
    </select>

      {/* <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
          />
        ))}

      </div> */}
    </div>
    );
}