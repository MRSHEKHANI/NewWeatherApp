import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { API_KEY, BASE_URL } from '../utils/constants';

export default function useWeather(city) {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!city) return;

        const fetchWeather = async () => {
            setLoading(true);
            setError(null);
            try {
                const [currentResponse, forecastResponse] = await Promise.all([
                    axios.get(`${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`),
                    axios.get(`${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`)
                ])
                setWeather(currentResponse?.data);
                setForecast(forecastResponse?.data);
            } catch (error) {
                setError(error.response?.data?.message || "Failed to fetch weather Data")
            } finally {
                setLoading(false)
            }
        }
        fetchWeather();
    }, [city])
    return { weather, forecast, loading, error };
}
