// PostgreSQL is an open-source, object-relational database management system (ORDBMS) that uses and extends SQL to store, manage, and retrieve structured data.

// JSONB storage
// Custom data types

// . Create a database
// CREATE DATABASE test_db;

// ALTER DATABASE RENAME TO'
// 

// 'ALTER DATABASE OWNER TO

// ALTER DATABASE target_database OWNER TO new_owner;


// Data Types boolean

// PostgreSQL's Boolean data type supports three states: TRUE, FALSE, and NULL.
// The BOOLEAN data type in PostgreSQL is a simple data type that can take on one of three possible states: TRUE, FALSE, or NULL. It is often used in scenarios where a binary choice is required, 
// CREATE DATABASE bookstore;
// CREATE TABLE book_availability (
//     book_id INT NOT NULL PRIMARY KEY,
//     available BOOLEAN NOT NULL
// );

// INSERT INTO book_availability (book_id, available)
// VALUES
//     (100, TRUE),
//     (200, FALSE),
//     (300, 't'),
//     (400, '1'),



//  Char VarChar
// he CHAR data type in PostgreSQL is one of the essential character data types for storing fixed-length strings. Unlike VARCHAR, which stores variable-length data, CHAR is used when we need to store a fixed-length string.

// CREATE TABLE char_test (
//     id serial PRIMARY KEY,
//     x CHAR (1),
//         y CHAR(10)
// );


// INSERT INTO char_test (x, y)
// VALUES
//     (
//         'Geeks',
//         'This is a test for char'
        
//     );


// The PostgreSQL VARCHAR data type is used to store variable-length character strings

// CREATE TABLE varchar_test (
//     id serial PRIMARY KEY,
//     x VARCHAR (1),
//         y VARCHAR(10)
// );

// INSERT INTO varchar_test (x, y)
// VALUES
//     (
//         'Geeks',
//         'This is a test for char'
        
//     );


// Date
// The DATE data type in PostgreSQL stores calendar dates without any associated time values. It follows the format YYYY-MM-DD (Year-Month-Day).

// CREATE TABLE employees (
//     id SERIAL PRIMARY KEY,
//     name VARCHAR(50),
//     birthdate DATE
// );

// INSERT INTO employees (name, birthdate)
// VALUES 
// ('Alice', '1990-01-15'),
// ('Bob', '1985-07-23'),
// ('Charlie', '2000-03-02');


// TIMESTAMP: It Stores date and time without any time zone information. It uses the format YYYY-MM-DD HH:MM.


// CREATE TABLE events (
//     id SERIAL PRIMARY KEY,
//     event_name VARCHAR(50),
//     event_start TIMESTAMP
// );

// INSERT INTO events (event_name, event_start)
// VALUES 
// ('Conference', '2024-12-01 09:00:00'),
// ('Webinar', '2024-12-05 14:00:00');


//clause

//  As the query set returned by the SELECT statement has no specific order, one can use the ORDER BY clause in the SELECT statement to sort the results in the desired manner

// SELECT
//     first_name,
//     last_name
// FROM
//     customer
// ORDER BY
//     first_name ASC,
//     last_name DESC;



// Using the ORDER BY Clause
// We can sort the results using the ORDER BY clause. For example, to retrieve employees sorted by salary in descending order:

// SELECT * FROM employees ORDER BY salary DESC;


// Using the LIMIT Clause
// To limit the number of rows returned, use the LIMIT clause. For instance, to retrieve only the top 3 highest-paid employees:

// SELECT * FROM employees ORDER BY salary DESC LIMIT 3;


// The GROUP BY clause groups rows that have the same values in specified columns into summary rows. For example, to find the average salary by department:

// SELECT department, AVG(salary) AS average_salary 
// FROM employees 
// GROUP BY department;


// The HAVING clause is used to filter the results of a query that includes an aggregate function, such as SUM(), COUNT(), MAX(), or AVG(). It allows us to specify conditions on the grouped results, making it an essential tool for querying aggregated data.


// SELECT
//     customer_id,
//     SUM (amount)
// FROM
//     payment
// GROUP BY
//     customer_id
// HAVING
//     SUM (amount) > 200;



// The PostgreSQL JOIN statement is a powerful tool for combining data or rows from one or more tables based on a common field between them.


// SELECT
//     film.film_id,
//     film.title,
//     inventory_id
// FROM
//     film
// LEFT JOIN inventory ON inventory.film_id = film.film_id;

// full join
// SELECT
//     title,
//     first_name,
//         last_name
// FROM
//     film f
// FULL OUTER JOIN actor a ON a.actor_id = f.film_id;

// triggers

// CREATE OR REPLACE FUNCTION Adding()
// RETURNS TRIGGER AS $$
// BEGIN
//     INSERT INTO student (name, age, phone) 
//     VALUES ('SANJAY', 21, 1234567890);
//     RETURN NEW;
// END;
// $$ LANGUAGE plpgsql;



// CREATE OR REPLACE TRIGGER example_trigger 
// AFTER INSERT ON employee
// FOR EACH ROW EXECUTE PROCEDURE Adding();


// INSERT INTO employee (name, age, number)  VALUES ('ram',21,'1234567898')




// CREATE OR REPLACE FUNCTION Adding()
// RETURNS TRIGGER AS $$
// BEGIN
//     INSERT INTO student (name, age, number) 
//     VALUES (NEW.name, NEW.age, NEW.number);
//     RETURN NEW;
// END;
// $$ LANGUAGE plpgsql;



// CREATE OR REPLACE TRIGGER example_trigger 
// AFTER INSERT ON employee
// FOR EACH ROW EXECUTE PROCEDURE Adding();


// INSERT INTO employee (name, age, number)  VALUES ('ramss',21,22)


// select * from student