# SQL & PL/SQL Question Index - Complete List

## 1. DDL COMMANDS (50 Questions)

### Table Creation (Questions 1-8)
1. Create STUDENT table with columns
2. Create EMPLOYEE table
3. Create DEPARTMENT table
4. Create BOOK table
5. Create COURSE table
6. Create PROJECT table
7. Create CUSTOMER table
8. Create SALES table

### Table Copying (Questions 9-10)
9. Copy EMP table structure only (EMP_COPY)
10. Copy EMP table with data (EMP_BACKUP)

### ALTER TABLE - ADD Columns (Questions 11-12)
11. Add EMAIL to STUDENT
12. Add PHONE to EMPLOYEE

### ALTER TABLE - MODIFY Columns (Questions 13-14)
13. Modify SNAME to VARCHAR2(50)
14. Modify SALARY to NUMBER(10,2)

### ALTER TABLE - Multiple Operations (Question 15)
15. Add CITY and PINCODE to CUSTOMER

### ALTER TABLE - RENAME Columns (Questions 16)
16. Rename SNAME to STUDENT_NAME

### ALTER TABLE - DROP Columns (Question 17)
17. Drop AGE from STUDENT

### ALTER TABLE - Constraints (Question 18)
18. Set SALARY to NOT NULL

### ALTER TABLE - Data Type Changes (Question 19)
19. Increase TITLE size to VARCHAR2(100)

### ALTER TABLE - Add New Columns (Question 20)
20. Add MANAGER_ID to EMPLOYEE

### DROP TABLE (Questions 21-25)
21. Drop STUDENT table
22. Drop CUSTOMER table
23. Drop PROJECT table (PURGE)
24. Drop SALES table
25. Drop COURSE table

### RENAME TABLE (Questions 26-30)
26. Rename STUDENT to STUDENTS
27. Rename EMPLOYEE to EMP_MASTER
28. Rename CUSTOMER to CLIENT
29. Rename BOOK to BOOK_DETAILS
30. Rename PROJECT to PROJECT_INFO

### TRUNCATE TABLE (Questions 31-35)
31. TRUNCATE STUDENT
32. TRUNCATE EMPLOYEE
33. TRUNCATE CUSTOMER
34. TRUNCATE SALES
35. TRUNCATE PROJECT

### TRAINING Table Operations (Questions 36-41)
36. Create TRAINING table
37. Add TRAINER_NAME to TRAINING
38. Modify TNAME size
39. Rename TRAINING to TRAINING_PROGRAM
40. TRUNCATE TRAINING_PROGRAM
41. Drop TRAINING_PROGRAM

### Complex Multi-Step Operations (Questions 42-50)
42. Create EMP_PROJECT, modify ROLE, add STATUS
43. Create PRODUCT, rename PNAME, modify PRICE
44. Create ORDERS, add/drop/re-add columns
45. Create EMP_TEMP, rename, truncate, drop
46. Create STUDENT_RECORD with modifications
47. Create EMP_ARCHIVE and rename
48. Create DEPT_BACKUP and restructure
49. Create SALES_DATA and rename
50. Create LOG_TABLE with full lifecycle

---

## 2. DML COMMANDS (30 Questions)

### INSERT Operations (Questions 1-10)
1. Insert single row into STUDENT
2. Insert single row into EMPLOYEE
3. Insert into DEPT
4. Insert with specific columns only
5. Insert multiple rows into COURSE
6. Insert from EMP into EMP_COPY
7. Insert filtered data (SAL > 3000)
8. Insert filtered by date (hired after 1981)
9. Insert selective columns from DEPT
10. Insert names and salaries into summary table

### UPDATE Operations (Questions 11-20)
11. Update specific employee salary
12. Increase all salaries by 10%
13. Update employee department
14. Update commission by job
15. Update employee job title
16. Update dept-specific salaries
17. Update salaries by job type
18. Update department location
19. Update NULL values
20. Update based on comparison with average

### DELETE Operations (Questions 21-30)
21. Delete specific employee
22. Delete all dept 30 employees
23. Delete by salary condition
24. Delete by hire date
25. Delete where commission is NULL
26. Delete by location
27. Delete by job type
28. Delete with min salary condition
29. Delete by department location
30. Delete by manager condition

---

## 3. DQL - SELECT QUERIES (10 Questions)

1. Select all columns (*)
2. Select specific columns (EMPNO, ENAME, SAL)
3. Select distinct job titles
4. Select with two columns
5. Select all department details
6. Select distinct departments
7. Select calculated fields (annual salary)
8. Select multiple columns with NULL handling
9. Select job and salary combination
10. Select with manager relationship

---

## 4. WHERE CLAUSE & SORTING (60 Questions)

### Simple Conditions (Questions 1-10)
1. Salary > 3000
2. Department = 10
3. Job = 'CLERK'
4. Hire date after 01-JAN-81
5. Salary < 1500
6. Salary > 2000 AND Job = 'MANAGER'
7. Department 10 OR 20
8. Salesman and salary > 1500
9. Clerk OR Analyst
10. Multiple conditions combined

### Range and IN Operators (Questions 11-15)
11. Department IN (10, 20, 30)
12. Job NOT IN values
13. Department NOT = 10
14. Salary BETWEEN values
15. Hire date BETWEEN dates

### ORDER BY Sorting (Questions 16-25)
16. Order by salary ascending
17. Order by salary descending
18. Order by hire date
19. Order by department and salary
20. Order by job and salary mixed
21. Order alphabetically
22. Dept 30 ordered by salary
23. Order by annual salary
24. Order by commission
25. Order by job and name

### Column Aliases (Questions 26-30)
26. Alias for employee name
27. Alias for salary
28. Aliases for multiple columns
29. Department number alias
30. Salary with alias

### Combined Conditions (Questions 31-40)
31. Null commission handling
32. Getting commission check
33. Null manager handling
34. Non-null manager check
35. Null commission and salary check
36. Null or salary condition
37. Null and salary check
38. Non-null manager qualification
39. Null manager check
40. Getting-commission check

### Complex Sorting (Questions 41-60)
41-60. Variations of sorting, aliasing, and filtering combined

---

## 5. LIKE OPERATOR - PATTERN MATCHING (60 Questions)

### Starting With Pattern (Questions 1-2)
1. Names starting with 'A'
2. Names starting with 'S'

### Ending With Pattern (Questions 3-4)
3. Names ending with 'N'
4. Names ending with 'R'

### Contains Pattern (Questions 5-6)
5. Names containing 'LL'
6. Names containing 'AR'

### Job Patterns (Questions 7-9)
7. Job starting with 'M'
8. Job ending with 'AN'
9. Job containing 'CL'

### Location Patterns (Question 10)
10. Location starting with 'N'

### Length-Based Patterns (Questions 11-15)
11. Exactly 4 characters
12. Exactly 5 characters
13. 2nd character is 'A'
14. 3rd character is 'L'
15. Job exactly 6 characters

### Complex Patterns (Questions 16-30)
16-30. Various combinations of wildcards and conditions

### Combined Conditions (Questions 31-60)
31-60. LIKE with WHERE, ORDER BY, and other clauses

---

## 6. GROUP BY / HAVING - AGGREGATION (70 Questions)

### Basic Aggregates (Questions 1-10)
1. Total employee count
2. Total salary sum
3. Average salary
4. Highest salary (MAX)
5. Lowest salary (MIN)
6. Distinct departments count
7. Manager count
8. Total commission sum
9. Average commission
10. Employees with commission count

### Department-Wise Aggregates (Questions 11-20)
11. Department-wise total salary
12. Department-wise average salary
13. Department-wise employee count
14. Job-wise employee count
15. Job-wise total salary
16. Job-wise max salary
17. Job-wise min salary
18. Department-wise max salary
19. Department-wise min salary
20. Department-wise average commission

### Multi-Group Aggregates (Questions 21-30)
21-30. Complex grouping by multiple columns

### HAVING Clause (Questions 31-40)
31-40. Filtering groups with HAVING conditions

### Advanced Aggregates (Questions 41-70)
41-70. Complex aggregations with multiple dimensions

---

## 7. SUBQUERIES - SINGLE ROW, MULTI-ROW, CORRELATED (70 Questions)

### Single-Row Subqueries (Questions 1-10)
1. Salary > JONES
2. Same salary as SCOTT
3. Hired after ALLEN
4. Same department as BLAKE
5. Same job as MILLER
6. Less than average salary
7. Greater than max CLERK salary
8. Minimum salary employee
9. Maximum salary employee
10. Department named ACCOUNTING

### Multi-Row Subqueries (Questions 11-20)
11. Department in NEW YORK
12. Salary matching any dept 30 salary
13. Earning more than all CLERKs
14. Earning less than any MANAGER
15. Job appearing in dept 20
16. Department with SALESMAN
17. Salary same as any CLERK
18. Not in SALESMAN departments
19. Earning more than all dept 10
20. Departments with more than 3 employees

### Correlated Subqueries (Questions 21-35)
21-35. Subqueries referencing outer query

### Complex Subqueries (Questions 36-70)
36-70. Nested and combined subqueries

---

## 8. SCALAR FUNCTIONS (60 Questions)

### Date Functions (Questions 1-10)
1. Days worked calculation
2. Format hire date as DAY, MONTH DD, YYYY
3. Employees joined in same month
4. Next Monday after hire date
5. Last day of joining month
6. Employees with > 10 years service
7. Months worked calculation
8. Date arithmetic (add 3.5 years)
9. Employees hired between dates
10. Years service calculation

### Numeric Functions (Questions 11-20)
11. Round salary to nearest 1000
12. Truncate salary to 2 decimals
13. Square root of salary
14. Absolute difference from 5000
15. Round up (CEIL)
16. Round down (FLOOR)
17. Random number 1-500
18. Modulo calculation
19. Power function (cubing)
20. Multiple rounding columns

### String Functions (Questions 21-35)
21. UPPER and LOWER case
22. String length
23. SUBSTR first 4 characters
24. Concatenation with separator
25. REPLACE characters
26. INSTR position finding
27. TRIM spaces
28. INITCAP formatting
29. SUBSTR last characters
30. LPAD padding
31. REPLACE spaces
32. LIKE pattern match
33. Character count excluding spaces
34. REVERSE string
35. Email domain extraction

### Conversion Functions (Questions 36-45)
36. TO_CHAR date format DD/MM/YYYY
37. TO_DATE string conversion
38. TO_CHAR currency format
39. TO_CHAR with commas
40. Date to Month DD, YYYY
41. TO_NUMBER conversion
42. Safe date conversion
43. Extract year only
44. Concatenate number as string
45. Multiple date formats

### NULL Handling Functions (Questions 46-60)
46. NVL with numeric default
47. NVL with text default
48. NVL2 three-way check
49. COALESCE multiple columns
50. NVL with average salary
51. NULLIF comparison
52. Replace NULL department
53. NULL commission display
54. DECODE salary categorization
55. CASE experience categorization
56. NVL for unknown job
57. NVL with date columns
58. Calculate bonus on NULL
59. COALESCE with multiple columns
60. Combined NVL and TO_CHAR

---

## 9. JOINS - INNER, OUTER, SELF, CARTESIAN (40 Questions)

### INNER JOIN (Questions 1-10)
1. Employee and department name
2. Name, salary, location
3. Specific department (dept 10)
4. With salary condition
5. Name, job, department name
6. CLERK location
7. Employees in specific location
8. All three key fields
9. By hire date
10. By commission status

### OUTER JOIN (Questions 11-15)
11. Salary range with department
12. Only employee in department
13. Department with more than 3 employees
14. Departments with low salaries
15. Managers earning more money

### Self JOIN (Questions 16-25)
16. Employees sharing same role
17. Employees and managers
18. Manager in different department
19. Highest in each department
20. Above average earnings
21. Max employees department
22. Highest salary department
23. Department averages
24. Department totals
25. Employee counts

### Complex JOIN (Questions 26-40)
26-40. Complex multi-table joins with conditions

---

## 10. SET OPERATORS - UNION, INTERSECT, MINUS (25 Questions)

### UNION (Questions 1-2)
1. Department numbers using UNION
2. Department numbers with duplicates (UNION ALL)

### INTERSECT (Question 3)
3. Common departments

### MINUS (Questions 4-5)
4. Departments in EMP but not DEPT
5. Departments in DEPT but not used

### Combined Names (Questions 6-10)
6. Employee and department names combined
7. With duplicates
8. Common jobs and departments
9. Names not matching
10. Locations not used

### Advanced SET Operations (Questions 11-25)
11-25. Complex combinations and restructuring

---

## 11. VIEWS - SIMPLE, COMPLEX, MATERIALIZED (35 Questions)

### Simple Views (Questions 1-5)
1. Employee name, salary, department
2. Joining EMP and DEPT
3. Department 10 employees
4. Annual salary calculation
5. Department details only

### Complex Views (Questions 6-10)
6. Multiple tables joined
7. High salary filtering (>3000)
8. Aggregated totals
9. Specific job type
10. With useful aliases

### Views with CHECK OPTION (Questions 11-15)
11. Department 20 with check
12. Insert via view
13. Invalid insert attempt
14. Update via view
15. Salary-based check

### READ ONLY Views (Questions 16-20)
16. READ ONLY employee view
17. READ ONLY with joins
18. Update attempt (should fail)
19. Insert attempt (should fail)
20. Specific department READ ONLY

### Materialized Views (Questions 21-35)
21-35. Various materialized view strategies

---

## 12. DCL & TCL (35 Questions)

### GRANT Operations (Questions 1-10)
1. Grant SELECT to USER1
2. Grant SELECT and INSERT
3. Grant ALL privileges
4. Grant with GRANT OPTION
5. Grant on specific column
6. Grant DELETE
7. Grant on multiple tables
8. Grant to PUBLIC
9. Grant with cascading
10. Grant UPDATE and DELETE

### REVOKE Operations (Questions 11-18)
11. Revoke SELECT
12. Revoke INSERT and UPDATE
13. Revoke ALL privileges
14. Revoke GRANT OPTION
15. Revoke column privileges
16. Revoke DELETE
17. Revoke from PUBLIC
18. Revoke ALL from user

### COMMIT Operations (Questions 19-23)
19. Insert and COMMIT
20. Update and COMMIT
21. Delete and COMMIT
22. Multiple inserts committed
23. Department update committed

### ROLLBACK Operations (Questions 24-28)
24. Insert and ROLLBACK
25. Update and ROLLBACK
26. Delete and ROLLBACK
27. Multiple operations ROLLBACK
28. Department update ROLLBACK

### SAVEPOINT Operations (Questions 29-35)
29. Insert with verification
30. Savepoint usage
31. Transaction with savepoint
32. Grant, DML, COMMIT
33. Revoke and verification
34. Update with SAVEPOINT
35. Complex transaction

---

## 13. PL/SQL - OUTPUT, VARIABLES, CONSTANTS (22 Questions)

1. Print name and city
2. Display numbers 1-5
3. Print current date
4. Employee name and salary variables
5. Variable for age
6. Sum of two variables
7. Employee summary
8. Swap two numbers
9. Rectangle area
10. Circle area with PI constant
11. Tax calculation with constant
12. Try modifying constant (error)
13. Simple interest calculation
14. Different datatypes
15. %TYPE attribute for salary
16. %ROWTYPE for record
17. DATE datatype usage
18. Convert number to string
19. Integrated variables
20. Display with %ROWTYPE
21. Bonus calculation
22. Integration of all concepts

---

## 14. PL/SQL - DECISION CONTROL IF, CASE (31 Questions)

### IF Statements (Questions 1-5)
1. Check positive number
2. Salary > 3000
3. Even number check
4. Day of week
5. Divisible by 5

### IF-ELSE (Questions 6-10)
6. Even or Odd
7. Positive or Negative
8. Compare two numbers
9. Pass or Fail
10. Above or Below average

### IF-ELSIF-ELSE (Questions 11-15)
11. Grade assignment
12. Greatest of three
13. Positive, Negative, Zero
14. Salary categorization
15. Bonus by job

### CASE Statements (Questions 16-20)
16. Day of week CASE
17. Grade assignment CASE
18. Even or Odd CASE
19. Department name CASE
20. Salary category CASE

### Loop Control (Questions 21-28)
21. Skip 5 with CONTINUE
22. Odd numbers only
23. Skip multiples of 3
24. Skip low salaries
25. EXIT at condition
26. EXIT when sum > 50
27. EXIT at negative
28. EXIT WHEN

### Combined Logic (Questions 29-31)
29. IF-ELSIF with CASE
30. Process salaries loop
31. Login system

---

## 15. PL/SQL - ITERATIVE CONTROL LOOPS (32 Questions)

### SIMPLE LOOP (Questions 1-6)
1. Print 1 to 5
2. Reverse 10 to 1
3. Sum of numbers
4. Multiplication table
5. Even numbers
6. Exit condition

### WHILE LOOP (Questions 7-12)
7. Print 1 to 10
8. Factorial calculation
9. Sum of digits
10. Reverse number
11. Palindrome check
12. Fibonacci series

### FOR LOOP (Questions 13-18)
13. Standard FOR loop
14. REVERSE keyword
15. Sum calculation
16. Mult table
17. Squares
18. Odd numbers

### Nested Loops (Questions 19-21)
19. Pattern printing * ** ***
20. Multiplication tables
21. Number patterns

### Loop Control (Questions 22-28)
22-28. CONTINUE and EXIT variations

### Database Loops (Questions 25-28)
25. Cursor loop through EMP
26. Update via loop
27. Display filtered data
28. Count via loop

### Advanced (Questions 29-32)
29. All three loops combined
30. Prime numbers
31. ATM attempts
32. Even and odd sum

---

## 16. PL/SQL - SELECT INTO, %TYPE, %ROWTYPE (17 Questions)

### SELECT INTO (Questions 1-6)
1. Fetch employee name
2. Retrieve salary
3. Fetch name and job
4. Display department
5. Fetch hire date
6. Count total employees

### %TYPE Anchoring (Questions 7-12)
7. Variable using %TYPE
8. Name and job with %TYPE
9. Fetch salary into %TYPE
10. Calculate annual with %TYPE
11. UPDATE using %TYPE
12. %TYPE from different table

### %ROWTYPE Anchoring (Questions 13-17)
13. %ROWTYPE record declaration
14. Fetch and display record
15. Display specific fields
16. UPDATE using %ROWTYPE
17. INSERT using %ROWTYPE

---

## Summary Statistics

- **Total Questions: 617**
- **Category Count: 16**
- **Largest Category: GROUP BY/HAVING (70 questions)**
- **Smallest Category: DQL Fundamentals (10 questions)**

## Learning Path Recommendation

1. Start → DDL Commands (basics of database structure)
2. Continue → DML Commands (inserting/modifying data)
3. Progress → DQL & SELECT (querying data)
4. Advance → WHERE & LIKE (filtering and patterns)
5. Deepen → GROUP BY/HAVING (aggregation)
6. Master → Subqueries (nested queries)
7. Perfect → JOINs (complex queries)
8. Expert → Scalar Functions (data manipulation)
9. Advanced → Views (database objects)
10. Expert Level → PL/SQL (programming logic)

---

Each question includes:
- Clear problem statement
- Complete SQL/PL/SQL solution
- Expected output
- Relevant explanations

Ideal for self-study, interview preparation, and database skill assessment.
