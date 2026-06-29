CREATE TABLE drivers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  license_no VARCHAR(40) UNIQUE NOT NULL,
  active BOOLEAN DEFAULT true
);

CREATE TABLE routes (
  id SERIAL PRIMARY KEY,
  origin VARCHAR(120) NOT NULL,
  destination VARCHAR(120) NOT NULL,
  distance_km NUMERIC(8,2)
);

CREATE TABLE shipments (
  id SERIAL PRIMARY KEY,
  cargo_type VARCHAR(80) NOT NULL,
  volume_bbl NUMERIC(10,2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  route_id INTEGER REFERENCES routes(id),
  driver_id INTEGER REFERENCES drivers(id),
  changed_by VARCHAR(80),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO drivers (name, license_no) VALUES
  ('Carlos Méndez', 'COL-88421'),
  ('Ana Ríos', 'COL-91002');

INSERT INTO routes (origin, destination, distance_km) VALUES
  ('Campo Rubiales', 'Terminal Villavicencio', 142.5),
  ('Campo Cusiana', 'Refinería Barrancabermeja', 318.0);

INSERT INTO shipments (cargo_type, volume_bbl, status, route_id, driver_id, changed_by) VALUES
  ('crude_light', 1200, 'assigned', 1, 1, 'dispatcher@petroflow.local'),
  ('crude_medium', 800, 'pending', 2, NULL, 'system');
