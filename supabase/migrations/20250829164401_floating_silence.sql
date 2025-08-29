/*
  # Bond Trading Platform Database Schema

  1. New Tables
    - `bonds`
      - `id` (uuid, primary key)
      - `name` (text) - Company/bond name
      - `rating` (text) - Credit rating (AAA, AA, A, BBB, etc.)
      - `face_value` (decimal) - Face value of the bond
      - `interest_rate` (decimal) - Annual interest rate percentage
      - `maturity_date` (date) - When the bond matures
      - `created_at` (timestamp)

    - `transactions`
      - `id` (uuid, primary key)
      - `buyer_id` (uuid, foreign key to auth.users)
      - `seller_id` (uuid, foreign key to auth.users, nullable for initial offerings)
      - `bond_id` (uuid, foreign key to bonds)
      - `price` (decimal) - Transaction price
      - `quantity` (integer) - Number of bonds traded
      - `timestamp` (timestamp)

    - `holdings`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `bond_id` (uuid, foreign key to bonds)
      - `quantity` (integer) - Number of bonds owned

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read public bond data
    - Add policies for users to manage their own transactions and holdings
    - Add policies for viewing transaction history
*/

-- Create bonds table
CREATE TABLE IF NOT EXISTS bonds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rating text NOT NULL CHECK (rating IN ('AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC', 'CC', 'C', 'D')),
  face_value decimal NOT NULL DEFAULT 1000,
  interest_rate decimal NOT NULL,
  maturity_date date NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id uuid REFERENCES auth.users(id) NOT NULL,
  seller_id uuid REFERENCES auth.users(id),
  bond_id uuid REFERENCES bonds(id) NOT NULL,
  price decimal NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  timestamp timestamptz DEFAULT now()
);

-- Create holdings table
CREATE TABLE IF NOT EXISTS holdings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  bond_id uuid REFERENCES bonds(id) NOT NULL,
  quantity integer NOT NULL DEFAULT 0,
  UNIQUE(user_id, bond_id)
);

-- Enable Row Level Security
ALTER TABLE bonds ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE holdings ENABLE ROW LEVEL SECURITY;

-- Create policies for bonds (public read)
CREATE POLICY "Anyone can read bonds"
  ON bonds
  FOR SELECT
  TO public
  USING (true);

-- Create policies for transactions
CREATE POLICY "Users can read all transactions"
  ON transactions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create transactions as buyer"
  ON transactions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = buyer_id);

-- Create policies for holdings
CREATE POLICY "Users can read their own holdings"
  ON holdings
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own holdings"
  ON holdings
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Insert sample bond data
INSERT INTO bonds (name, rating, face_value, interest_rate, maturity_date) VALUES
  ('Apple Inc. Corporate Bond 2030', 'AAA', 1000, 3.25, '2030-06-15'),
  ('Microsoft Corporation 2029', 'AAA', 1000, 2.90, '2029-11-30'),
  ('Amazon.com Inc. 2031', 'AA', 1000, 4.10, '2031-08-22'),
  ('Tesla Inc. Corporate Bond 2028', 'A', 1000, 5.75, '2028-12-01'),
  ('Ford Motor Company 2027', 'BBB', 1000, 6.20, '2027-09-15'),
  ('General Electric 2026', 'BBB', 1000, 4.85, '2026-03-10'),
  ('JPMorgan Chase & Co. 2032', 'AA', 1000, 3.60, '2032-01-25'),
  ('Coca-Cola Company 2029', 'A', 1000, 3.95, '2029-07-12');