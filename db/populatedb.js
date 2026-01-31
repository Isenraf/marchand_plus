#! /usr/bin/env node
require("dotenv").config();
const { Client } = require("pg");

const SQL = `
CREATE TABLE category (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'active' NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE UNIQUE INDEX idx_category_name ON category(name);

CREATE TABLE brand (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'active' NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE UNIQUE INDEX idx_brand_name ON brand(name);

CREATE TABLE product (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category_id INT NOT NULL,
  brand_id INT NOT NULL,
  min_stock_level INT DEFAULT 0,
  max_stock_level INT,
  reorder_point INT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active' NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
    
  CONSTRAINT fk_product_category FOREIGN KEY(category_id) 
    REFERENCES category(id) ON DELETE RESTRICT,
    
  CONSTRAINT fk_product_brand FOREIGN KEY(brand_id)
    REFERENCES brand(id) ON DELETE RESTRICT
);

CREATE INDEX idx_product_name ON product(name);

CREATE TABLE product_price (
  id SERIAL PRIMARY KEY,
  product_id INT NOT NULL,
  purchase_price NUMERIC(12,2) NOT NULL,
  sale_price NUMERIC(12,2) NOT NULL,
  credit_price NUMERIC(12,2),
  is_active BOOLEAN DEFAULT TRUE,
  valid_from TIMESTAMP DEFAULT NOW(),
  valid_to TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
    
  CONSTRAINT fk_price_product FOREIGN KEY(product_id)
    REFERENCES product(id) ON DELETE RESTRICT
);

CREATE INDEX idx_price_product_active ON product_price(product_id, is_active);

CREATE TABLE stock_movement (
  id SERIAL PRIMARY KEY,
  product_id INT NOT NULL,
  type VARCHAR(20) NOT NULL,
  quantity INT NOT NULL CHECK(quantity >= 0),
  note TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
    
  CONSTRAINT fk_stock_product FOREIGN KEY(product_id)
    REFERENCES product(id) ON DELETE RESTRICT
);

CREATE INDEX idx_stock_product ON stock_movement(product_id);


INSERT INTO category (name, description)
VALUES
  ('Electronics', 'Devices, gadgets, and accessories'),
  ('Groceries', 'Everyday food and household items'),
  ('Stationery', 'Office and school supplies');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: `postgresql://${process.env.DATABASE_USER}:${process.env.DATABASE_PASS}@localhost:5432/${process.env.DATABASE_NAME}`,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
