import pg from "pg";

export const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "bdhotel",
  password: "78949909",
  port: 5432,
});
