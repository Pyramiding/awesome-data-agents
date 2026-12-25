-- Fictional library. Count printed books on the second floor.
-- sqlite3 -header -column :memory: < examples/filter-counterexample.sql
CREATE TABLE books (
    book_id INTEGER PRIMARY KEY,
    format TEXT NOT NULL,
    floor INTEGER NOT NULL
);
INSERT INTO books VALUES (1, 'print', 2), (2, 'audio', 1);

CREATE VIEW filter_counts AS
SELECT COUNT(*) FILTER (WHERE format = 'print' AND floor = 2) AS reference_count,
       COUNT(*) FILTER (WHERE format = 'print') AS missing_floor,
       COUNT(*) FILTER (WHERE floor = 2) AS missing_format
FROM books;

SELECT 'original' AS fixture, * FROM filter_counts;

-- Change one condition at a time using values already present in each column.
INSERT INTO books VALUES (3, 'print', 1);
SELECT 'add_print_1' AS fixture, * FROM filter_counts;

INSERT INTO books VALUES (4, 'audio', 2);
SELECT 'add_audio_2' AS fixture, * FROM filter_counts;
