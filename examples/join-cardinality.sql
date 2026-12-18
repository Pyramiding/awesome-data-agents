-- Fictional library data. Run with: sqlite3 :memory: < examples/join-cardinality.sql
CREATE TABLE loans (
    loan_id INTEGER PRIMARY KEY,
    book_id INTEGER NOT NULL
);

CREATE TABLE book_topics (
    book_id INTEGER NOT NULL,
    topic TEXT NOT NULL,
    PRIMARY KEY (book_id, topic)
);

INSERT INTO loans (loan_id, book_id) VALUES
    (1, 101), (2, 101), (3, 102), (4, 103), (5, 103);

INSERT INTO book_topics (book_id, topic) VALUES
    (101, 'astronomy'), (101, 'history'), (102, 'botany');

-- Each output row represents a matching loan-topic pair.
CREATE VIEW joined_loans AS
SELECT loans.loan_id
FROM loans
JOIN book_topics ON book_topics.book_id = loans.book_id;

-- Each output row represents one loan for a book with at least one topic.
CREATE VIEW eligible_loans AS
SELECT loans.loan_id
FROM loans
WHERE EXISTS (
    SELECT 1
    FROM book_topics
    WHERE book_topics.book_id = loans.book_id
);

SELECT
    'baseline' AS fixture,
    COUNT(*) AS joined_rows,
    COUNT(DISTINCT loan_id) AS distinct_loans,
    (SELECT COUNT(*) FROM eligible_loans) AS eligible_loans
FROM joined_loans;

-- Add a tag without adding any loans or tagging a previously untagged book.
INSERT INTO book_topics (book_id, topic) VALUES (101, 'maps');

SELECT
    'extra_topic' AS fixture,
    COUNT(*) AS joined_rows,
    COUNT(DISTINCT loan_id) AS distinct_loans,
    (SELECT COUNT(*) FROM eligible_loans) AS eligible_loans
FROM joined_loans;
