-- Starter schema (PR 11, PR 12, PR 42). Run in the Supabase SQL editor.
create extension if not exists "pgcrypto";

create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text unique not null,
  created_at timestamptz default now()
);

create table trips (
  id uuid primary key default gen_random_uuid(),
  invite_code text unique not null,
  name text not null,
  rough_month text,
  group_size int,
  organizer_id uuid references users(id),
  status text default 'planning',
  created_at timestamptz default now()
);

create table members (
  trip_id uuid references trips(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  joined_at timestamptz default now(),
  primary key (trip_id, user_id)
);

create table preferences (
  trip_id uuid references trips(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  budget_min int,
  budget_max int,
  mood text,
  available_dates date[],
  primary key (trip_id, user_id)
);

create table polls (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  question text not null,
  locked_option text
);

create table votes (
  poll_id uuid references polls(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  option text not null,
  primary key (poll_id, user_id)
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  user_id uuid references users(id),
  amount_inr int not null,
  razorpay_link_id text,
  status text default 'pending',
  paid_at timestamptz
);
