require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 5000;

const API_KEY = process.env.OPENWEATHERMAP_API_KEY;

// Create a connection pool to the database
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'weather_app',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.get('/api/weather', async (req, res) => {
  const city = req.query.city;
  if (!city) {
    return res.status(400).json({ message: 'City is required' });
  }

  if (!API_KEY) {
    return res.status(500).json({ message: 'API key is not set. Please add your OpenWeatherMap API key to the .env file.' });
  }

  try {
    // Check for cached data first
    const [rows] = await pool.query('SELECT * FROM weather_cache WHERE city = ? AND timestamp > NOW() - INTERVAL 10 MINUTE', [city]);

    if (rows.length > 0) {
      return res.json(JSON.parse(rows[0].weather_data));
    }

    // If no recent cache, fetch from API
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await axios.get(url);
    const weatherData = response.data;

    // Store in cache
    await pool.query('INSERT INTO weather_cache (city, weather_data) VALUES (?, ?) ON DUPLICATE KEY UPDATE weather_data = ?, timestamp = NOW()', [city, JSON.stringify(weatherData), JSON.stringify(weatherData)]);

    res.json(weatherData);

  } catch (error) {
    console.error('Error in /api/weather:', error);
    if (error.response) {
      res.status(error.response.status).json({ message: error.response.data.message });
    } else {
      res.status(500).json({ message: 'Error fetching weather data' });
    }
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
