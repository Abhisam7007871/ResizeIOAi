CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscription_plan VARCHAR(50) DEFAULT 'free',
  usage INT DEFAULT 0
);

CREATE TABLE images (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  original_path VARCHAR(255),
  edited_path VARCHAR(255),
  metadata JSONB
);

CREATE TABLE chat (
  message_id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  content TEXT,
  image_id INT REFERENCES images(id),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);