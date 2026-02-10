CREATE TABLE carriers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  code INT NOT NULL
);

INSERT INTO carriers (name, code) VALUES ('Vivo', 15);
INSERT INTO carriers (name, code) VALUES ('Tim', 41);
INSERT INTO carriers (name, code) VALUES ('Oi', 31);
INSERT INTO carriers (name, code) VALUES ('Claro', 21);

CREATE TABLE phones (
  id SERIAL PRIMARY KEY,
  number VARCHAR(11) NOT NULL UNIQUE,
  document VARCHAR(14) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  "carrierId" INTEGER NOT NULL REFERENCES carriers(id),
  "createdAt" TIMESTAMP DEFAULT NOW()
);

CREATE TABLE recharges (
  id SERIAL PRIMARY KEY,
  "phoneId" INTEGER NOT NULL REFERENCES phones(id),
  amount NUMERIC(10,2) NOT NULL,
  "createdAt" TIMESTAMP DEFAULT NOW()
);
