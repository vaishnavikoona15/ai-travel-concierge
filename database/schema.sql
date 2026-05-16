-- Users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    travel_style VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Trips table
CREATE TABLE IF NOT EXISTS trips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    destination VARCHAR(255) NOT NULL,
    duration_days INTEGER NOT NULL,
    budget NUMERIC(12, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    interests TEXT[],
    travel_style VARCHAR(50),
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);

-- Itineraries table
CREATE TABLE IF NOT EXISTS itineraries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
    day_number INTEGER NOT NULL,
    title VARCHAR(255),
    activities JSONB,
    meals JSONB,
    estimated_cost NUMERIC(12, 2),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Budget breakdown table
CREATE TABLE IF NOT EXISTS budget_breakdowns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
    accommodation NUMERIC(12, 2),
    food NUMERIC(12, 2),
    transport NUMERIC(12, 2),
    activities NUMERIC(12, 2),
    miscellaneous NUMERIC(12, 2),
    total NUMERIC(12, 2),
    created_at TIMESTAMP DEFAULT NOW()
);