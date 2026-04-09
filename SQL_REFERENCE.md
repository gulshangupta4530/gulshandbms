# SQL & PL/SQL Quick Reference Guide

## DDL (Data Definition Language) - Table Structure

### CREATE TABLE
```sql
CREATE TABLE table_name (
  column_name data_type [constraints],
  column_name data_type [constraints]
);

-- Example
CREATE TABLE STUDENT (
  SID NUMBER,
  SNAME VARCHAR2(30),
  AGE NUMBER,
  COURSE VARCHAR2(20)
);
```

### ALTER TABLE - ADD Column
```sql
ALTER TABLE table_name ADD (column_name data_type);

-- Example
ALTER TABLE STUDENT ADD (EMAIL VARCHAR2(50));
```

### ALTER TABLE - MODIFY Column
```sql
ALTER TABLE table_name MODIFY (column_name new_data_type);

-- Example
ALTER TABLE STUDENT MODIFY (SNAME VARCHAR2(50));
```

### ALTER TABLE - DROP Column
```sql
ALTER TABLE table_name DROP COLUMN column_name;

-- Example
ALTER TABLE STUDENT DROP COLUMN AGE;
```

### ALTER TABLE - RENAME Column
```sql
ALTER TABLE table_name RENAME COLUMN old_name TO new_name;

-- Example
ALTER TABLE STUDENT RENAME COLUMN SNAME TO STUDENT_NAME;
```

### RENAME TABLE
```sql
RENAME old_table_name TO new_table_name;

-- Example
RENAME STUDENT TO STUDENTS;
```

### DROP TABLE
```sql
DROP TABLE table_name;      -- Can be recovered from recycle bin
DROP TABLE table_name PURGE; -- Permanent deletion

-- Example
DROP TABLE STUDENT PURGE;
```

### TRUNCATE TABLE
```sql
TRUNCATE TABLE table_name; -- Removes all rows, keeps structure

-- Example
TRUNCATE TABLE STUDENT;
```

### CREATE TABLE AS SELECT
```sql
CREATE TABLE new_table AS SELECT * FROM existing_table;

-- Structure only
CREATE TABLE new_table AS SELECT * FROM existing_table WHERE 1=0;

-- Example
CREATE TABLE EMP_BACKUP AS SELECT * FROM EMP;
```

---

## DML (Data Manipulation Language)

### INSERT
```sql
-- Insert single row
INSERT INTO table_name VALUES (value1, value2, ...);

-- Insert specific columns
INSERT INTO table_name (col1, col2) VALUES (val1, val2);

-- Insert from another table
INSERT INTO table_name SELECT * FROM another_table;

-- Examples
INSERT INTO STUDENT VALUES (101, 'RAHUL', 20, 'MCA');
INSERT INTO STUDENT (SID, SNAME) VALUES (102, 'PRIYA');
INSERT INTO EMP_COPY SELECT * FROM EMP WHERE SAL > 3000;
```

### UPDATE
```sql
-- Update all rows
UPDATE table_name SET column = value;

-- Update with WHERE clause
UPDATE table_name SET column = value WHERE condition;

-- Update multiple columns
UPDATE table_name SET col1 = val1, col2 = val2 WHERE condition;

-- Examples
UPDATE EMP SET SAL = 2000 WHERE ENAME = 'SMITH';
UPDATE EMP SET SAL = SAL * 1.10;
UPDATE DEPT SET LOC = 'MUMBAI' WHERE DEPTNO = 30;
```

### DELETE
```sql
-- Delete all rows
DELETE FROM table_name;

-- Delete with condition
DELETE FROM table_name WHERE condition;

-- Examples
DELETE FROM EMP WHERE ENAME = 'SMITH';
DELETE FROM EMP WHERE SAL < 1000;
DELETE FROM EMP WHERE DEPTNO = 30;
```

---

## DQL (Data Query Language)

### SELECT
```sql
-- Basic SELECT
SELECT * FROM table_name;
SELECT column1, column2 FROM table_name;

-- With WHERE
SELECT * FROM table_name WHERE condition;

-- With ORDER BY
SELECT * FROM table_name ORDER BY column [ASC|DESC];

-- With DISTINCT
SELECT DISTINCT column FROM table_name;

-- With aliases
SELECT column AS alias FROM table_name;

-- Examples
SELECT * FROM EMP;
SELECT ENAME, SAL FROM EMP;
SELECT * FROM EMP WHERE SAL > 3000;
SELECT * FROM EMP ORDER BY SAL DESC;
SELECT DISTINCT JOB FROM EMP;
SELECT ENAME AS Name, SAL AS Salary FROM EMP;
```

---

## WHERE Clause - Operators

### Comparison Operators
```sql
=  Equal to
!= or <> Not equal to
<  Less than
<= Less than or equal
>  Greater than
>= Greater than or equal

-- Examples
SELECT * FROM EMP WHERE SAL > 3000;
SELECT * FROM EMP WHERE JOB = 'CLERK';
SELECT * FROM EMP WHERE SAL <= 1500;
```

### Logical Operators
```sql
AND All conditions must be true
OR  Any condition can be true
NOT Negates condition

-- Examples
SELECT * FROM EMP WHERE SAL > 2000 AND JOB = 'MANAGER';
SELECT * FROM EMP WHERE JOB = 'CLERK' OR JOB = 'ANALYST';
SELECT * FROM EMP WHERE JOB != 'MANAGER';
```

### Range Operators
```sql
BETWEEN value1 AND value2
IN (value1, value2, ...)
NOT IN (...)

-- Examples
SELECT * FROM EMP WHERE SAL BETWEEN 1000 AND 3000;
SELECT * FROM EMP WHERE DEPTNO IN (10, 20, 30);
SELECT * FROM EMP WHERE JOB NOT IN ('CLERK', 'ANALYST');
```

### NULL Operators
```sql
IS NULL     Check for NULL
IS NOT NULL Check for non-NULL

-- Examples
SELECT * FROM EMP WHERE COMM IS NULL;
SELECT * FROM EMP WHERE MGR IS NOT NULL;
```

### LIKE Operator
```sql
%  matches any sequence of characters
_  matches single character

-- Examples
SELECT * FROM EMP WHERE ENAME LIKE 'S%';      -- Starts with S
SELECT * FROM EMP WHERE ENAME LIKE '%N';      -- Ends with N
SELECT * FROM EMP WHERE ENAME LIKE '%LL%';    -- Contains LL
SELECT * FROM EMP WHERE ENAME LIKE '_MITH';   -- 5 chars, ends with MITH
SELECT * FROM EMP WHERE ENAME LIKE '____';    -- Exactly 4 characters
```

---

## Aggregate Functions

```sql
COUNT(*)         Count of all rows
COUNT(column)    Count of non-NULL values
SUM(column)      Sum of values
AVG(column)      Average of values
MIN(column)      Minimum value
MAX(column)      Maximum value

-- Examples
SELECT COUNT(*) FROM EMP;
SELECT SUM(SAL) FROM EMP;
SELECT AVG(SAL) FROM EMP;
SELECT MAX(SAL), MIN(SAL) FROM EMP;
SELECT COUNT(COMM) FROM EMP; -- Only non-NULL commission
```

---

## GROUP BY & HAVING

```sql
-- GROUP BY
SELECT column, aggregate_function(column)
FROM table_name
GROUP BY column;

-- GROUP BY with HAVING
SELECT column, aggregate_function(column)
FROM table_name
GROUP BY column
HAVING aggregate_function(column) condition;

-- Examples
SELECT DEPTNO, COUNT(*) FROM EMP GROUP BY DEPTNO;
SELECT JOB, AVG(SAL) FROM EMP GROUP BY JOB;
SELECT DEPTNO, AVG(SAL) FROM EMP GROUP BY DEPTNO HAVING AVG(SAL) > 2000;
SELECT JOB, COUNT(*) FROM EMP GROUP BY JOB HAVING COUNT(*) > 2;
```

---

## JOINS

### INNER JOIN
```sql
SELECT a.col1, b.col2
FROM table1 a
INNER JOIN table2 b ON a.id = b.id;

-- Using WHERE clause
SELECT e.ENAME, d.DNAME
FROM EMP e, DEPT d
WHERE e.DEPTNO = d.DEPTNO;
```

### LEFT OUTER JOIN
```sql
SELECT a.col1, b.col2
FROM table1 a
LEFT OUTER JOIN table2 b ON a.id = b.id;

-- All rows from table1, matching from table2
```

### RIGHT OUTER JOIN
```sql
SELECT a.col1, b.col2
FROM table1 a
RIGHT OUTER JOIN table2 b ON a.id = b.id;

-- All rows from table2, matching from table1
```

### FULL OUTER JOIN
```sql
SELECT a.col1, b.col2
FROM table1 a
FULL OUTER JOIN table2 b ON a.id = b.id;

-- All rows from both tables
```

### Self JOIN
```sql
SELECT e.ENAME AS Employee, m.ENAME AS Manager
FROM EMP e
LEFT OUTER JOIN EMP m ON e.MGR = m.EMPNO;
```

---

## Subqueries

### Single-Row Subquery
```sql
SELECT * FROM EMP
WHERE SAL = (SELECT MAX(SAL) FROM EMP);

SELECT * FROM EMP
WHERE DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'SALES');
```

### Multi-Row Subquery
```sql
SELECT * FROM EMP
WHERE SAL IN (SELECT SAL FROM EMP WHERE DEPTNO = 30);

SELECT * FROM EMP
WHERE DEPTNO IN (SELECT DEPTNO FROM EMP WHERE JOB = 'MANAGER');
```

### Correlated Subquery
```sql
SELECT e.ENAME, e.SAL
FROM EMP e
WHERE e.SAL > (SELECT AVG(sal) FROM EMP WHERE DEPTNO = e.DEPTNO);
```

---

## Scalar Functions

### String Functions
```sql
UPPER(string)        -- Convert to uppercase
LOWER(string)        -- Convert to lowercase
LENGTH(string)       -- Return length
SUBSTR(string, pos)  -- Extract substring
INSTR(string, char)  -- Find position of character
TRIM(string)         -- Remove leading/trailing spaces
REPLACE(text, old, new) -- Replace characters
CONCAT(str1, str2)   -- Concatenate strings
INITCAP(string)      -- First letter capital

-- Examples
SELECT UPPER(ENAME) FROM EMP;
SELECT LENGTH(ENAME), ENAME FROM EMP;
SELECT SUBSTR(ENAME, 1, 4) FROM EMP;
SELECT ENAME || ' - ' || JOB FROM EMP;
```

### Numeric Functions
```sql
ROUND(number, decimals)  -- Round to specified decimals
TRUNC(number, decimals)  -- Truncate decimals
CEIL(number)             -- Round up
FLOOR(number)            -- Round down
ABS(number)              -- Absolute value
MOD(num1, num2)          -- Modulo (remainder)
POWER(num, exp)          -- Power
SQRT(number)             -- Square root

-- Examples
SELECT ROUND(SAL, -3) FROM EMP;
SELECT TRUNC(SAL, 2) FROM EMP;
SELECT CEIL(SAL), FLOOR(SAL) FROM EMP;
SELECT ABS(SAL - 5000) FROM EMP;
```

### Date Functions
```sql
SYSDATE              -- Current date and time
NEXT_DAY(date, day)  -- Next occurrence of day
LAST_DAY(date)       -- Last day of month
ADD_MONTHS(date, n)  -- Add n months
MONTHS_BETWEEN(d1, d2) -- Months between dates
TO_DATE(string, format) -- Convert to date
TO_CHAR(date, format)   -- Format date as string

-- Examples
SELECT SYSDATE FROM DUAL;
SELECT ENAME, NEXT_DAY(HIREDATE, 'MONDAY') FROM EMP;
SELECT ENAME, LAST_DAY(HIREDATE) FROM EMP;
SELECT ADD_MONTHS(HIREDATE, 12) FROM EMP;
SELECT TRUNC(MONTHS_BETWEEN(SYSDATE, HIREDATE)) FROM EMP;
```

### Conversion Functions
```sql
TO_CHAR(date, 'DD/MM/YYYY')    -- Date to string
TO_DATE('string', 'DD/MM/YYYY') -- String to date
TO_NUMBER(string)               -- String to number

-- Examples
SELECT TO_CHAR(SYSDATE, 'DD/MM/YYYY') FROM DUAL;
SELECT TO_CHAR(SAL, '$9,999.99') FROM EMP;
SELECT TO_DATE('15-AUG-2020', 'DD-MON-YYYY') FROM DUAL;
```

### NULL Handling Functions
```sql
NVL(col, default)           -- Replace NULL with default
NVL2(col, if_not_null, if_null) -- Two-way check
COALESCE(col1, col2, ...)   -- First non-NULL value
NULLIF(col1, col2)          -- NULL if equal
DECODE(col, val1, res1, ...)     -- If-then-else
CASE WHEN ... THEN ... END   -- Complex conditions

-- Examples
SELECT NVL(COMM, 0) FROM EMP;
SELECT NVL2(COMM, 'Has Commission', 'No Commission') FROM EMP;
SELECT COALESCE(COMM, SAL*0.1, 0) FROM EMP;
SELECT DECODE(JOB, 'MANAGER', 'Senior', 'CLERK', 'Junior', 'Other') FROM EMP;
```

---

## Set Operators

### UNION (Remove Duplicates)
```sql
SELECT col FROM table1
UNION
SELECT col FROM table2;
```

### UNION ALL (Keep Duplicates)
```sql
SELECT col FROM table1
UNION ALL
SELECT col FROM table2;
```

### INTERSECT (Common Rows)
```sql
SELECT col FROM table1
INTERSECT
SELECT col FROM table2;
```

### MINUS (Difference)
```sql
SELECT col FROM table1
MINUS
SELECT col FROM table2;
```

---

## Views

### Create Simple View
```sql
CREATE VIEW view_name AS
SELECT columns FROM table WHERE condition;

-- Example
CREATE VIEW HIGH_SAL_VIEW AS
SELECT ENAME, SAL FROM EMP WHERE SAL > 3000;
```

### Create View with Check Option
```sql
CREATE VIEW view_name AS
SELECT columns FROM table WHERE condition
WITH CHECK OPTION;
```

### Create Read-Only View
```sql
CREATE VIEW view_name AS
SELECT columns FROM table WHERE condition
WITH READ ONLY;
```

### Create Materialized View
```sql
CREATE MATERIALIZED VIEW mv_name AS
SELECT columns FROM table WHERE condition;

-- Refresh
BEGIN DBMS_MVIEW.REFRESH('mv_name'); END;

-- Drop
DROP MATERIALIZED VIEW mv_name;
```

---

## PL/SQL - Basic Structure

### Simple Block
```sql
BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello');
END;
/
```

### Block with Declarations
```sql
DECLARE
  v_name VARCHAR2(20) := 'John';
  v_sal  NUMBER := 5000;
BEGIN
  DBMS_OUTPUT.PUT_LINE(v_name || ' - ' || v_sal);
END;
/
```

### With Constants
```sql
DECLARE
  c_TAX_RATE CONSTANT NUMBER := 0.10;
  v_sal NUMBER := 10000;
  v_total NUMBER;
BEGIN
  v_total := v_sal * (1 + c_TAX_RATE);
  DBMS_OUTPUT.PUT_LINE('Total: ' || v_total);
END;
/
```

---

## PL/SQL - Control Structures

### IF Statement
```sql
IF condition THEN
  statements;
END IF;

IF condition THEN
  statements;
ELSE
  statements;
END IF;

IF condition THEN
  statements;
ELSIF condition THEN
  statements;
ELSE
  statements;
END IF;
```

### CASE Statement
```sql
CASE selector
  WHEN value1 THEN result1;
  WHEN value2 THEN result2;
  ELSE result_default;
END CASE;

CASE
  WHEN condition1 THEN result1;
  WHEN condition2 THEN result2;
  ELSE result_default;
END CASE;
```

---

## PL/SQL - Loops

### SIMPLE LOOP
```sql
DECLARE i NUMBER := 1;
BEGIN
  LOOP
    DBMS_OUTPUT.PUT_LINE(i);
    i := i + 1;
    EXIT WHEN i > 10;
  END LOOP;
END;
/
```

### WHILE LOOP
```sql
DECLARE i NUMBER := 1;
BEGIN
  WHILE i <= 10 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
    i := i + 1;
  END LOOP;
END;
/
```

### FOR LOOP
```sql
BEGIN
  FOR i IN 1..10 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
  END LOOP;
END;
/

-- Reverse
BEGIN
  FOR i IN REVERSE 1..10 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
  END LOOP;
END;
/
```

---

## PL/SQL - SELECT INTO

```sql
DECLARE
  v_name EMP.ENAME%TYPE;
  v_sal  EMP.SAL%TYPE;
BEGIN
  SELECT ENAME, SAL INTO v_name, v_sal
  FROM EMP
  WHERE EMPNO = 7369;
  
  DBMS_OUTPUT.PUT_LINE(v_name || ': ' || v_sal);
END;
/
```

---

## PL/SQL - Records (%ROWTYPE)

```sql
DECLARE
  v_emp EMP%ROWTYPE;
BEGIN
  SELECT * INTO v_emp FROM EMP WHERE EMPNO = 7369;
  
  DBMS_OUTPUT.PUT_LINE('Name: ' || v_emp.ENAME);
  DBMS_OUTPUT.PUT_LINE('Salary: ' || v_emp.SAL);
  DBMS_OUTPUT.PUT_LINE('Dept: ' || v_emp.DEPTNO);
END;
/
```

---

## Transaction Controls

### COMMIT
```sql
UPDATE EMP SET SAL = 5000 WHERE ENAME = 'SMITH';
COMMIT;
```

### ROLLBACK
```sql
UPDATE EMP SET SAL = 10000 WHERE ENAME = 'KING';
ROLLBACK;
```

### SAVEPOINT
```sql
INSERT INTO DEPT VALUES (99, 'TEST', 'CITY');
SAVEPOINT SP1;

INSERT INTO DEPT VALUES (98, 'TEMP', 'TOWN');
ROLLBACK TO SP1;

COMMIT;
```

---

## Common SQL Patterns

### Find Maximum Salary in Each Department
```sql
SELECT DEPTNO, MAX(SAL)
FROM EMP
GROUP BY DEPTNO;
```

### Find Employees Above Department Average
```sql
SELECT e.ENAME, e.SAL
FROM EMP e
WHERE e.SAL > (SELECT AVG(SAL) FROM EMP WHERE DEPTNO = e.DEPTNO);
```

### Find Nth Highest Salary
```sql
SELECT * FROM EMP
WHERE SAL = (SELECT NTH_VALUE(SAL, 2) WITHIN GROUP (ORDER BY SAL DESC) FROM EMP);
```

### Find Duplicates
```sql
SELECT SAL, COUNT(*)
FROM EMP
GROUP BY SAL
HAVING COUNT(*) > 1;
```

### Rank Employees by Salary
```sql
SELECT ENAME, SAL, ROW_NUMBER() OVER (ORDER BY SAL DESC) AS Rank
FROM EMP;
```

---

## Data Types

### Numeric
```
NUMBER              General number
NUMBER(p)           p digits
NUMBER(p,s)         p total digits, s decimals
INTEGER             Whole number
```

### Character
```
CHAR(n)             Fixed length
VARCHAR2(n)         Variable length (recommended)
NCHAR(n)            National character set
NVARCHAR2(n)        National variable character
```

### Date/Time
```
DATE                Date and time
TIMESTAMP           More precision
INTERVAL Year TO Month
INTERVAL Day To Second
```

### Large Objects
```
BLOB                Binary large object
CLOB                Character large object
NCLOB               National character LOB
```

---

## Constraints

### Primary Key
```sql
CREATE TABLE EMP (
  EMPNO NUMBER PRIMARY KEY,
  ...
);
```

### Foreign Key
```sql
CREATE TABLE EMP (
  ...
  DEPTNO NUMBER REFERENCES DEPT(DEPTNO),
  ...
);
```

### Unique
```sql
CREATE TABLE EMP (
  EMAIL VARCHAR2(50) UNIQUE,
  ...
);
```

### Not Null
```sql
CREATE TABLE EMP (
  ENAME VARCHAR2(20) NOT NULL,
  ...
);
```

### Check
```sql
CREATE TABLE EMP (
  SAL NUMBER CHECK (SAL > 0),
  ...
);
```

---

## Tips & Best Practices

1. **Always use table aliases** in queries with multiple tables
2. **Use DISTINCT sparingly** - can be expensive
3. **Index frequently queried columns** for performance
4. **Use appropriate data types** to save space
5. **Avoid SELECT *** - select only needed columns
6. **Use parameters in WHERE** instead of hardcoding values
7. **Comment your code** for clarity
8. **Test with sample data** before production
9. **Use transactions** for data consistency
10. **Backup before significant changes** to database

---

Last Updated: April 2026
Quick Reference Version 1.0
