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