# **App Name**: SensorFlow Dashboard

## Core Features:

- Firebase Configuration: Allow users to input their Firebase project ID and establish a connection to their database. Store the ID, and display a real-time status indicator.
- Real-time Data Fetching: Fetch the last 100 readings using the Firebase REST API (.json endpoint) and continuously update the dashboard with new data in real-time.
- Soil Moisture Visualization: Display a line chart visualizing soil moisture percentage over time using Chart.js. Display current value in a prominent stat card.
- Temperature and Humidity Visualization: Show a line chart visualizing temperature and humidity over time, utilizing a dual Y-axis with Chart.js.  Display current values in prominent stat cards.
- Data Table Display: Present sensor readings in a scrollable table with columns for datetime, temperature, humidity, soil_moisture_percent, and soil_moisture_raw, and order them from the most recent readings to the oldest.
- Data Export: Provide an 'Export All Data to CSV' button that downloads all data in the Firebase Realtime Database as a CSV file, following the defined format (timestamp, datetime, temperature, humidity, soil_moisture_percent, soil_moisture_raw), with the file named sensor_data_YYYYMMDD_HHMMSS.csv.
- Data Clearing Tool: Provide a tool with clear warnings allowing users to clear sensor data within a given time window.

## Style Guidelines:

- Primary color: Saturated blue (#29ABE2) to represent technology and trust.
- Background color: Light gray (#F0F4F7), for a modern light theme with good contrast.
- Accent color: Vibrant orange (#FF9933) to highlight key interactive elements and data points.
- Body and headline font: 'Inter' (sans-serif) for a modern, clean, and highly readable interface.
- Use clear, consistent, and minimalistic icons to represent different sensor parameters and functions.
- Employ a card-based layout, arranging different sections such as charts, tables, and controls into visually distinct cards. Use CSS Grid and Flexbox for responsive and adaptable layouts across various devices.
- Incorporate smooth transitions and loading animations to enhance user experience and provide visual feedback during data fetching and updates.