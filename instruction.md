# Quality Assurance and Software Testing  
## Lab 2: Black Box Testing Techniques

### Objective
The objective of this lab is to provide hands-on experience in applying Black Box Testing Techniques using real-world web applications and REST APIs.

By the end of this lab series, you will:

- Understand and apply key black box testing techniques:
  - Equivalence Partitioning
  - Boundary Value Analysis
  - Decision Table Testing
  - State Transition Testing
  - Use Case Testing
- Learn how to design test cases systematically instead of ad-hoc testing
- Perform both manual and automated testing using:
  - Postman and browser tools
  - Playwright (for API and UI automation)

---

### Systems Under Test
Students will test the following real, publicly available systems:

- REST API – Reqres (https://reqres.in/)
- E-commerce – nopCommerce Demo  (demo.nopcommerce.com)
- Bookstore – Books to Scrape  (books.toscrape.com)

---

## Lab 1: Equivalence Partitioning

**System Under Test:** Reqres API – Registration Endpoint  

### Objective
Test valid and invalid combinations of inputs (e.g., missing password, invalid email) by dividing them into equivalence classes.

- Use Postman to send test inputs manually.
- Write a Playwright API script to automate request testing for each partition.

### Deliverables
- Equivalence class table  
- Test evidence (Postman or Playwright logs/scripts)  

---

## Lab 2: Boundary Value Analysis (BVA)

**System Under Test:** Books to Scrape  

### Objective
Identify boundary values for book prices (assumed £0–£100) and verify all displayed prices fall within expected range.

- Manually browse and collect sample prices.
- Scrape all book prices using Playwright and validate the boundary conditions.

### Deliverables
- Boundary value test matrix  
- Screenshots or script + results  

---

## Lab 3: Decision Table Testing

**System Under Test:** nopCommerce – Cart Page  

### Objective
Create and test discount logic based on login status, coupon use, and cart total.

### Assumed Logic

| Logged In | Coupon Applied | Cart >= $100 | Expected Discount |
|----------|---------------|--------------|-------------------|
| Yes      | Yes           | Yes          | 20%               |
| No       | Yes           | Yes          | 10%               |
| Yes      | No            | Yes          | 5%                |
| No       | No            | No           | 0%                |

### Deliverables
- Decision table  
- Automate these cases using data-driven Playwright tests  

---

## Lab 4: State Transition Testing

**System Under Test:** nopCommerce – Login Page  

### Objective
Model login system as a state machine. Include:
- Successful login  
- Invalid credentials  
- Lockout behavior (if present)  

- Draw state diagram and test transitions manually.
- Automate login attempts using Playwright and assert state transitions.

### Deliverables
- State diagram (hand-drawn or digital)  
- Automated transition logs  

---

## Lab 5: Use Case Testing (End-to-End)

**System Under Test:** nopCommerce  

### Objective
Test a full user flow:
Add product to cart → Checkout → Confirm order  

- Write out steps and test manually.
- Automate the end-to-end flow using Playwright UI automation.

### Deliverables
- Use case steps or flowchart  
- Manual checklist or automation script + success criteria  

---

## Reflection

- Which technique was most effective for each system?  
- What challenges did you face in automation vs manual execution?  
- How would you integrate these techniques into a CI/CD testing pipeline?  

---

## Final Deliverables

### Report Includes:
- Equivalence tables  
- State diagrams  
- Screenshots  
- Test data sheets  
- Screenshots + results  
- Playwright scripts  
- Automation logs  
- Diagrams and data models  
- Reflection answers  

---

## Assessment Rubric

- Accurate use of each black box testing technique per activity (15 points)  
- Tables, diagrams, test cases are clear, structured, and well explained (10 points)  
- Tests reflect the correct implementation of the testing technique (10 points)  
- Uses Reqres, nopCommerce, and Books to Scrape as instructed (5 points)  
- Submission is well-formatted, error-free, and complete (5 points)  
- Reflection (5 points)  

**Total: 50 points**