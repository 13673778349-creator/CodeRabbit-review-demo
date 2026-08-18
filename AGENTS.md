# Project Review Rules

This is a test shopping-cart project.

## Business rules

- A product price must be zero or greater.
- A product quantity must be a positive integer.
- A discount percentage must be between 0 and 100.
- The final order total must never be negative.
- Monetary results must be rounded to two decimal places.

## Security rules

- Never construct SQL queries by concatenating user input.
- Database queries must use parameterized statements.
- Never store passwords, API keys, or access tokens in source code.

## Review expectations

- Report violations of these rules during code review.
- Explain the real consequence of each problem.
- Prefer fixing the underlying business rule instead of hiding the error.
