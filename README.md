
# JavaScript Calculator Application

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## Project Overview

A responsive calculator application built using HTML5, CSS3,
and Vanilla JavaScript.

The application supports basic arithmetic operations, decimal
numbers, percentage calculations, sign conversion, and
keyboard interactions.

This project is part of my JavaScript Project-Based Mastery
journey, focused on developing practical programming skills,
problem-solving abilities, and clean coding practices.

## Features

- Addition, subtraction, multiplication, and division
- Decimal number support
- Percentage calculation
- Positive and negative number conversion
- All Clear (AC) functionality
- Delete last digit (DEL)
- Continuous calculations
- Division-by-zero error handling
- Duplicate decimal point prevention
- Keyboard support
- Responsive user interface
- Calculation logic without using eval()

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript (ES6+) | Application logic and interactivity |
| DOM API | Dynamic user interface updates |
| Git | Version control |
| GitHub | Source code hosting |

## Screenshots

### Calculator Interface

![Calculator Interface](screenshots/calculator.png)

### Calculation Example

![Calculation Example](screenshots/calculation.png)

### Mobile View

![Mobile View](screenshots/mobile-view.png)

### ipad View

![ipad View](screenshots/ipad-view.png)

## Project Structure

```text
02-Calculator-Application/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── calculator.png
    ├── calculation.png
    ├── mobile-view.png
    └── ipad-view.png
```

## How to Run Locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open the index.html file in a web browser.

Alternatively, use the Live Server extension in VS Code.

No external dependencies or package installation are required.

## Keyboard Shortcuts

| Key | Function |
|-----|----------|
| 0-9 | Enter numbers |
| + | Addition |
| - | Subtraction |
| * | Multiplication |
| / | Division |
| . | Decimal point |
| % | Percentage |
| Enter or = | Calculate result |
| Backspace | Delete last digit |
| Escape or Delete | Clear calculator |

## JavaScript Concepts Implemented

- Variables and constants
- JavaScript data types
- Arithmetic and logical operators
- Type conversion and type coercion
- Functions and arrow functions
- Parameters and arguments
- Return statements
- Conditional statements
- Switch statements
- String methods
- DOM manipulation
- Event handling
- Event bubbling and delegation
- HTML data attributes and dataset
- Application state management
- Guard clauses
- Input and result validation
- Pure and impure functions
- Floating-point precision handling

## Application Workflow

1. The user clicks a button or presses a keyboard key.
2. JavaScript identifies and processes the input.
3. The application updates its internal state.
4. The calculation function performs the selected operation.
5. The DOM is updated with the calculated result.

## Learning Outcomes

Through this project, I practiced:

- Building interactive applications using Vanilla JavaScript.
- Managing application state with JavaScript variables.
- Handling user interactions through browser events.
- Implementing event delegation to manage multiple buttons.
- Converting strings into numerical values.
- Handling invalid calculations and edge cases.
- Separating calculation logic from UI logic.
- Writing reusable and maintainable functions.
- Debugging JavaScript applications using browser DevTools.
- Implementing mathematical operations without eval().

## Current Limitations

- Operations are evaluated sequentially rather than using
  mathematical operator precedence.
- Percentage divides the current value by 100.
- Calculation history is not stored permanently.
- Repeated equals functionality is not implemented.
- Floating-point results are rounded for display.

## Future Enhancements

- Scientific calculator functionality
- Calculation history
- Local Storage integration
- Light and dark theme switching
- Memory functions (M+, M-, MR, MC)
- Mathematical operator precedence
- Repeated equals functionality
- Automated unit testing

## Author

**Rahul Kumar Jangid**

Aspiring Full-Stack Developer

## Acknowledgements

This project was developed as part of my JavaScript
Project-Based Mastery learning journey to strengthen
my frontend development and problem-solving skills.

---

If you find this project useful, consider giving it a star.

## Live Demo

[View Live Calculator](https://iamrahuljangid.github.io/javascript-calculator-application/)
