# DBMS - Comprehensive SQL & PL/SQL Question Bank

## Project Overview
A complete database management system website with 600+ SQL and PL/SQL questions organized by categories with solutions and expected outputs.

## File Structure
- **data_complete.js** - Complete question database with all 600+ questions
- **dbms.html** - Main HTML interface
- **dbms.js** - JavaScript logic and UI control
- **data1.js** - Fallback data (partial)

## Question Categories

### 1. **DDL Commands (50 Questions)**
- Table creation with various column types
- ALTER TABLE operations (ADD, MODIFY, DROP columns)
- Table renaming and structure changes
- TRUNCATE and DROP operations
- Complex multi-step table transformations

### 2. **DML Commands (30 Questions)**
- INSERT operations (single and bulk)
- UPDATE with conditions
- DELETE with various filters
- INSERT INTO...SELECT statements
- Filtered data operations

### 3. **DQL - SELECT Queries (10 Questions)**
- Basic SELECT operations
- DISTINCT clause
- Alias usage
- Multiple column selection

### 4. **WHERE Clause (60 Questions)**
- Comparison operators
- Logical operators (AND, OR, NOT)
- BETWEEN operator
- NULL checks
- ORDER BY sorting
- Aliasing columns

### 5. **LIKE Operator (60 Questions)**
- Pattern matching with wildcards (%, _)
- Starting with patterns
- Ending with patterns
- Containing patterns
- Position-based matching

### 6. **GROUP BY / HAVING (70 Questions)**
- Aggregate functions (COUNT, SUM, AVG, MIN, MAX)
- Group By operations
- HAVING clauses
- Department-wise calculations
- Job-wise aggregations
- Complex grouping with multiple columns

### 7. **Subqueries (70 Questions)**
- Single-row subqueries
- Multi-row subqueries (IN, ANY, ALL)
- Correlated subqueries
- Subqueries in SELECT, WHERE, FROM clauses
- Nested subqueries

### 8. **Scalar Functions (60 Questions)**
- **Date Functions**: SYSDATE, NEXT_DAY, LAST_DAY, ADD_MONTHS, MONTHS_BETWEEN
- **Numeric Functions**: ROUND, TRUNC, CEIL, FLOOR, MOD, POWER, SQRT, ABS
- **String Functions**: UPPER, LOWER, LENGTH, SUBSTR, INSTR, REPLACE, TRIM, CONCAT, INITCAP, REVERSE
- **Conversion Functions**: TO_CHAR, TO_DATE, TO_NUMBER
- **NULL Functions**: NVL, NVL2, COALESCE, NULLIF, DECODE, CASE

### 9. **Joins (40 Questions)**
- INNER JOIN
- LEFT/RIGHT OUTER JOIN
- Self joins
- Cartesian joins
- Multiple table joins
- Complex join conditions

### 10. **SET Operators (25 Questions)**
- UNION (removes duplicates)
- UNION ALL (keeps duplicates)
- INTERSECT (common rows)
- MINUS (difference)

### 11. **Views (35 Questions)**
- Simple views
- Complex views with joins and aggregates
- Views with CHECK OPTION
- READ ONLY views
- Materialized views
- View refresh strategies

### 12. **DCL & TCL (35 Questions)**
- GRANT privileges
- REVOKE privileges
- COMMIT transactions
- ROLLBACK operations
- SAVEPOINT usage
- Transaction control

### 13. **PL/SQL - Variables & Output (22 Questions)**
- DBMS_OUTPUT.PUT_LINE
- Variable declarations
- Constants
- %TYPE and %ROWTYPE attributes
- Datatypes (NUMBER, VARCHAR2, DATE)

### 14. **PL/SQL - Decision Control (31 Questions)**
- IF statements
- IF-ELSIF-ELSE
- CASE statements
- Loop control (CONTINUE, EXIT)
- Conditional logic

### 15. **PL/SQL - Loops (32 Questions)**
- SIMPLE LOOP
- WHILE LOOP
- FOR LOOP
- Nested loops
- Loop patterns and sequences
- Database cursor loops

### 16. **PL/SQL - SELECT INTO (17 Questions)**
- SELECT INTO statements
- %TYPE attribute anchoring
- %ROWTYPE record structures
- Database operations within PL/SQL

## Features

### Search & Filter
- Search questions by keyword
- Filter by category
- Sort by difficulty/type

### Each Question Includes
1. **Question Description** - Clear problem statement
2. **SQL/PL/SQL Code** - Complete solution
3. **Expected Output** - Sample output for verification
4. **Comments** - Explanation of key concepts

### User Interface
- Responsive design
- Color-coded categories
- Easy navigation
- Copy-to-clipboard functionality
- Syntax highlighting

## How to Use

1. **View Questions by Category**
   - Select a category from the sidebar
   - All questions in that category will display

2. **Search Questions**
   - Use the search box to find specific questions
   - Results are filtered in real-time

3. **View Solutions**
   - Click on any question to view the SQL/PL/SQL code
   - See the expected output
   - Try running it in your Oracle database

4. **Study Efficiently**
   - Start with basic DDL/DML
   - Progress to SELECT queries
   - Master JOINs and subqueries
   - Learn advanced PL/SQL

## Question Distribution
- **DDL Commands**: 50 questions
- **DML Commands**: 30 questions
- **DQL Fundamentals**: 10 questions
- **WHERE Clause**: 60 questions
- **LIKE Operator**: 60 questions
- **GROUP BY/HAVING**: 70 questions
- **Subqueries**: 70 questions
- **Scalar Functions**: 60 questions
- **Joins**: 40 questions
- **SET Operators**: 25 questions
- **Views**: 35 questions
- **DCL & TCL**: 35 questions
- **PL/SQL Variables**: 22 questions
- **PL/SQL Decision**: 31 questions
- **PL/SQL Loops**: 32 questions
- **PL/SQL SELECT INTO**: 17 questions

**Total: 617 Questions**

## Database Tables Used
- **EMP** - Employee table with 14 sample records
- **DEPT** - Department table with 4 departments
- **STUDENT** - Sample student records
- **EMPLOYEE** - Employee details
- **DEPARTMENT** - Department information
- **BOOK** - Book catalog
- **COURSE** - Course information
- **PROJECT** - Project management
- **CUSTOMER** - Customer data
- **SALES** - Sales transactions

## Technical Stack
- **Frontend**: HTML5, CSS3, JavaScript
- **Database**: Oracle SQL
- **Data Format**: JSON
- **Styling**: Modern UI with gradients and animations

## Tips for Learning
1. **Practice Sequential Learning**: Start with DDL, then DML, then DQL
2. **Run Every Query**: Don't just read, execute each SQL statement
3. **Modify and Experiment**: Change WHERE clauses, conditions, etc.
4. **Understand Concepts**: Focus on understanding not memorization
5. **Use Comments**: Add comments to explain complex queries
6. **Create Test Data**: Practice with sample datasets

## Common SQL Patterns
- **Filtering**: WHERE, HAVING clauses
- **Aggregation**: GROUP BY, aggregate functions
- **Joining**: INNER/OUTER JOIN, self-joins
- **Subqueries**: IN, EXISTS, correlated subqueries
- **Functions**: String, date, numeric, conversion functions
- **Transactions**: COMMIT, ROLLBACK, SAVEPOINT

## PL/SQL Concepts
1. **Variables & Constants**: Declaration and usage
2. **Decision Control**: IF, CASE statements
3. **Loops**: SIMPLE, WHILE, FOR loops
4. **Cursor Operations**: Fetching database records
5. **Exception Handling**: Error handling in PL/SQL
6. **Procedures & Functions**: Reusable code blocks

## Notes
- All questions include sample outputs
- Some outputs depend on actual data in the database
- Oracle database syntax is used throughout
- Some functions may vary slightly between SQL versions
- Modify table names as needed for your database

---

Created for comprehensive SQL and PL/SQL learning and practice.
Last Updated: April 2026
