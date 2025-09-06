CREATE TABLE traffic_logs (
    id SERIAL PRIMARY KEY,
    location VARCHAR(50),
    vehicle_count INT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE signals (
    id SERIAL PRIMARY KEY,
    location VARCHAR(50),
    green_time INT,
    red_time INT,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
