# Weather App

A full-stack weather application that shows the weather across the world and also the live weather at that current time.

## Prerequisites

- Node.js and npm
- MySQL (You can use XAMPP)
- An OpenWeatherMap API key. You can get a free one from [https://openweathermap.org/](https://openweathermap.org/)

## Setup Instructions

### 1. Backend Setup

1.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file by copying the example file:
    ```bash
    cp .env.example .env
    ```
4.  Open the `.env` file and add your OpenWeatherMap API key and MySQL database credentials.

5.  Import the database schema. You can do this by executing the `server/schema.sql` file in your MySQL database.

### 2. Frontend Setup

1.  Navigate to the `client` directory:
    ```bash
    cd client
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```

## Running the Application

1.  **Start the backend server:** In the `server` directory, run:
    ```bash
    npm start
    ```
2.  **Start the frontend application:** In a separate terminal, navigate to the `client` directory and run:
    ```bash
    npm start
    ```
3.  Open your browser and navigate to `http://localhost:3000`.
