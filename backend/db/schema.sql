CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50) NOT NULL CHECK (type IN ('testimony', 'prayer')),
  category VARCHAR(100) NOT NULL,
  name VARCHAR(255),
  phone VARCHAR(50),
  address VARCHAR(255),
  is_anonymous BOOLEAN DEFAULT FALSE,
  pastor_reference_date DATE,
  pastor_reference_service VARCHAR(255),
  original_text TEXT,
  audio_url TEXT,
  video_url TEXT,
  image_urls JSONB,
  transcript_ml TEXT,
  transcript_en TEXT,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'ready', 'completed', 'archived')),
  spoken_date DATE,
  urgency VARCHAR(50) DEFAULT 'normal' CHECK (urgency IN ('normal', 'urgent')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  processed BOOLEAN DEFAULT FALSE
);

CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'editor' CHECK (role IN ('admin', 'editor')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES admin_users(id),
  action VARCHAR(255) NOT NULL,
  submission_id UUID REFERENCES submissions(id),
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
