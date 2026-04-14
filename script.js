class PuzzleGame {
    constructor() {
        this.currentLevel = 1;
        this.attempts = 0;
        this.startTime = Date.now();
        this.timerInterval = null;
        this.levels = this.createLevels();
        
        this.initializeElements();
        this.bindEvents();
        this.startTimer();
        this.loadLevel(1);
    }

    createLevels() {
        return [
            // Math Puzzles (1-30)
            {
                category: "Math",
                title: "Simple Addition",
                question: "What is 15 + 27?",
                answer: "42",
                hint: "Add the tens place, then the ones place"
            },
            {
                category: "Math",
                title: "Multiplication",
                question: "What is 8 × 7?",
                answer: "56",
                hint: "Think of it as 8 groups of 7"
            },
            {
                category: "Math",
                title: "Division",
                question: "What is 144 ÷ 12?",
                answer: "12",
                hint: "How many times does 12 go into 144?"
            },
            {
                category: "Math",
                title: "Square Numbers",
                question: "What is 13²?",
                answer: "169",
                hint: "13 × 13"
            },
            {
                category: "Math",
                title: "Square Root",
                question: "What is √256?",
                answer: "16",
                hint: "What number multiplied by itself equals 256?"
            },
            {
                category: "Math",
                title: "Percentage",
                question: "What is 25% of 80?",
                answer: "20",
                hint: "25% is the same as 1/4"
            },
            {
                category: "Math",
                title: "Fractions",
                question: "What is 3/4 + 1/4?",
                answer: "1",
                hint: "Add the numerators when denominators are the same"
            },
            {
                category: "Math",
                title: "Order of Operations",
                question: "What is 5 + 3 × 2?",
                answer: "11",
                hint: "PEMDAS: Multiplication before addition"
            },
            {
                category: "Math",
                title: "Exponents",
                question: "What is 2³?",
                answer: "8",
                hint: "2 × 2 × 2"
            },
            {
                category: "Math",
                title: "Negative Numbers",
                question: "What is -5 + 12?",
                answer: "7",
                hint: "Start at -5 and move 12 units to the right"
            },
            {
                category: "Math",
                title: "Decimal Addition",
                question: "What is 3.14 + 2.86?",
                answer: "6",
                hint: "Line up the decimal points"
            },
            {
                category: "Math",
                title: "Average",
                question: "What is the average of 10, 20, and 30?",
                answer: "20",
                hint: "Add them up and divide by 3"
            },
            {
                category: "Math",
                title: "Factorial",
                question: "What is 4! (4 factorial)?",
                answer: "24",
                hint: "4 × 3 × 2 × 1"
            },
            {
                category: "Math",
                title: "Prime Number",
                question: "What is the next prime number after 17?",
                answer: "19",
                hint: "Prime numbers are only divisible by 1 and themselves"
            },
            {
                category: "Math",
                title: "LCM",
                question: "What is the least common multiple of 6 and 8?",
                answer: "24",
                hint: "The smallest number divisible by both 6 and 8"
            },
            {
                category: "Math",
                title: "GCD",
                question: "What is the greatest common divisor of 24 and 36?",
                answer: "12",
                hint: "The largest number that divides both 24 and 36"
            },
            {
                category: "Math",
                title: "Mixed Operations",
                question: "What is (15 - 3) ÷ 4 + 2?",
                answer: "5",
                hint: "Follow order of operations"
            },
            {
                category: "Math",
                title: "Cube Root",
                question: "What is the cube root of 27?",
                answer: "3",
                hint: "What number cubed equals 27?"
            },
            {
                category: "Math",
                title: "Scientific Notation",
                question: "What is 5.2 × 10³?",
                answer: "5200",
                hint: "Move the decimal point 3 places to the right"
            },
            {
                category: "Math",
                title: "Absolute Value",
                question: "What is | -15 |?",
                answer: "15",
                hint: "Absolute value is always positive"
            },
            {
                category: "Math",
                title: "Inequality",
                question: "Solve for x: 2x + 5 = 13",
                answer: "4",
                hint: "Subtract 5 from both sides, then divide by 2"
            },
            {
                category: "Math",
                title: "Ratio",
                question: "If 3 apples cost $1.50, how much do 5 apples cost?",
                answer: "2.50",
                hint: "Set up a proportion"
            },
            {
                category: "Math",
                title: "Compound Interest",
                question: "If $100 earns 10% interest, what's the total after one year?",
                answer: "110",
                hint: "100 + (100 × 0.10)"
            },
            {
                category: "Math",
                title: "Pythagorean Theorem",
                question: "If a=3 and b=4, what is c in a² + b² = c²?",
                answer: "5",
                hint: "9 + 16 = c²"
            },
            {
                category: "Math",
                title: "Logarithm",
                question: "What is log₂(8)?",
                answer: "3",
                hint: "2 to what power equals 8?"
            },
            {
                category: "Math",
                title: "Complex Number",
                question: "What is i²?",
                answer: "-1",
                hint: "i is the imaginary unit where i² = -1"
            },
            {
                category: "Math",
                title: "Modulo",
                question: "What is 17 mod 5?",
                answer: "2",
                hint: "The remainder when 17 is divided by 5"
            },
            {
                category: "Math",
                title: "Binary to Decimal",
                question: "What is 1010 in decimal?",
                answer: "10",
                hint: "1×8 + 0×4 + 1×2 + 0×1"
            },
            {
                category: "Math",
                title: "Hexadecimal",
                question: "What is FF in hexadecimal equal to in decimal?",
                answer: "255",
                hint: "15×16 + 15 = 255"
            },

            // Logic Puzzles (31-60)
            {
                category: "Logic",
                title: "Number Pattern",
                question: "What comes next: 2, 4, 8, 16, ?",
                answer: "32",
                hint: "Each number is doubled"
            },
            {
                category: "Logic",
                title: "Fibonacci",
                question: "What comes next: 1, 1, 2, 3, 5, 8, ?",
                answer: "13",
                hint: "Each number is the sum of the previous two"
            },
            {
                category: "Logic",
                title: "Odd One Out",
                question: "Which is different: 2, 3, 5, 7, 9 (enter the number)?",
                answer: "9",
                hint: "Think about prime numbers"
            },
            {
                category: "Logic",
                title: "Letter Pattern",
                question: "What comes next: A, C, E, G, ?",
                answer: "I",
                hint: "Skip one letter each time"
            },
            {
                category: "Logic",
                title: "Roman Numerals",
                question: "What is XXIV in Arabic numerals?",
                answer: "24",
                hint: "X=10, V=5, I=1"
            },
            {
                category: "Logic",
                title: "Time Puzzle",
                question: "If it's 3:15 PM now, what time will it be in 45 minutes?",
                answer: "4:00",
                hint: "Add 45 minutes to 3:15"
            },
            {
                category: "Logic",
                title: "Age Puzzle",
                question: "John is twice as old as Mary. Mary is 10. How old is John?",
                answer: "20",
                hint: "2 × 10"
            },
            {
                category: "Logic",
                title: "Calendar",
                question: "If today is Monday, what day is it in 10 days?",
                answer: "Thursday",
                hint: "10 ÷ 7 = 1 remainder 3"
            },
            {
                category: "Logic",
                title: "Coin Problem",
                question: "You have 3 quarters and 2 dimes. How much money?",
                answer: "0.95",
                hint: "3×0.25 + 2×0.10"
            },
            {
                category: "Logic",
                title: "Speed Distance",
                question: "If you drive 60 mph for 2 hours, how far do you travel?",
                answer: "120",
                hint: "60 × 2"
            },
            {
                category: "Logic",
                title: "Temperature",
                question: "What is 100°C in Fahrenheit?",
                answer: "212",
                hint: "(100 × 9/5) + 32"
            },
            {
                category: "Logic",
                title: "Area",
                question: "What is the area of a square with side 5?",
                answer: "25",
                hint: "side × side"
            },
            {
                category: "Logic",
                title: "Perimeter",
                question: "What is the perimeter of a rectangle 3×5?",
                answer: "16",
                hint: "2 × (3 + 5)"
            },
            {
                category: "Logic",
                title: "Volume",
                question: "What is the volume of a cube with side 2?",
                answer: "8",
                hint: "2 × 2 × 2"
            },
            {
                category: "Logic",
                title: "Triangle Sum",
                question: "What is the sum of angles in a triangle?",
                answer: "180",
                hint: "Always 180 degrees"
            },
            {
                category: "Logic",
                title: "Dice Probability",
                question: "What's the probability of rolling a 6 on a fair die?",
                answer: "1/6",
                hint: "One favorable outcome out of six"
            },
            {
                category: "Logic",
                title: "Card Probability",
                question: "Probability of drawing an ace from a standard deck?",
                answer: "1/13",
                hint: "4 aces out of 52 cards"
            },
            {
                category: "Logic",
                title: "Series Completion",
                question: "Complete: 1, 4, 9, 16, 25, ?",
                answer: "36",
                hint: "Perfect squares"
            },
            {
                category: "Logic",
                title: "Word Problem",
                question: "If 3 cats catch 3 mice in 3 minutes, how many cats catch 100 mice in 100 minutes?",
                answer: "3",
                hint: "Each cat catches one mouse per minute"
            },
            {
                category: "Logic",
                title: "Pattern Recognition",
                question: "What comes next: 1, 8, 27, 64, ?",
                answer: "125",
                hint: "Cubes: 1³, 2³, 3³, 4³, 5³"
            },
            {
                category: "Logic",
                title: "Logical Deduction",
                question: "All roses are flowers. Some flowers fade. Do all roses fade? (yes/no)",
                answer: "no",
                hint: "Not necessarily from the given information"
            },
            {
                category: "Logic",
                title: "Number Sequence",
                question: "What's missing: 3, 6, 9, ?, 15",
                answer: "12",
                hint: "Add 3 each time"
            },
            {
                category: "Logic",
                title: "Alphabet Position",
                question: "What is the 15th letter of the alphabet?",
                answer: "O",
                hint: "A=1, B=2, C=3..."
            },
            {
                category: "Logic",
                title: "Sum of Digits",
                question: "What is the sum of digits in 1234?",
                answer: "10",
                hint: "1 + 2 + 3 + 4"
            },
            {
                category: "Logic",
                title: "Product of Digits",
                question: "What is the product of digits in 234?",
                answer: "24",
                hint: "2 × 3 × 4"
            },
            {
                category: "Logic",
                title: "Reverse Number",
                question: "What is 456 reversed?",
                answer: "654",
                hint: "Write the digits backwards"
            },
            {
                category: "Logic",
                title: "Digital Root",
                question: "What is the digital root of 38? (sum digits until single digit)",
                answer: "2",
                hint: "3 + 8 = 11, then 1 + 1 = 2"
            },
            {
                category: "Logic",
                title: "Armstrong Number",
                question: "Is 153 an Armstrong number? (sum of cubes of digits equals the number) (yes/no)",
                answer: "yes",
                hint: "1³ + 5³ + 3³ = 153"
            },
            {
                category: "Logic",
                title: "Palindrome",
                question: "Is 121 a palindrome? (yes/no)",
                answer: "yes",
                hint: "Reads the same forwards and backwards"
            },
            {
                category: "Logic",
                title: "Even or Odd",
                question: "Is 789 even or odd?",
                answer: "odd",
                hint: "Look at the last digit"
            },
            {
                category: "Logic",
                title: "Divisible by 3",
                question: "Is 123 divisible by 3? (yes/no)",
                answer: "yes",
                hint: "Sum of digits is divisible by 3"
            },
            {
                category: "Logic",
                title: "Leap Year",
                question: "Was 2020 a leap year? (yes/no)",
                answer: "yes",
                hint: "Divisible by 4, but not by 100 unless also by 400"
            },

            // Sudoku Puzzles (61-75)
            {
                category: "Sudoku",
                title: "Easy Sudoku 1",
                question: this.createSudokuPuzzle([
                    [5,3,0,0,7,0,0,0,0],
                    [6,0,0,1,9,5,0,0,0],
                    [0,9,8,0,0,0,0,6,0],
                    [8,0,0,0,6,0,0,0,3],
                    [4,0,0,8,0,3,0,0,1],
                    [7,0,0,0,2,0,0,0,6],
                    [0,6,0,0,0,0,2,8,0],
                    [0,0,0,4,1,9,0,0,5],
                    [0,0,0,0,8,0,0,7,9]
                ]),
                answer: "483921657967345821251876493598132674624587139739264581816953742378419265145678398",
                hint: "Start with cells that have only one possible value"
            },
            {
                category: "Sudoku",
                title: "Easy Sudoku 2",
                question: this.createSudokuPuzzle([
                    [0,0,0,2,6,0,7,0,1],
                    [6,8,0,0,7,0,0,9,0],
                    [1,9,0,0,0,4,5,0,0],
                    [8,2,0,1,0,0,0,4,0],
                    [0,0,4,6,0,2,9,0,0],
                    [0,5,0,0,0,3,0,2,8],
                    [0,0,9,3,0,0,0,7,4],
                    [0,4,0,0,5,0,0,3,6],
                    [7,0,3,0,1,8,0,0,0]
                ]),
                answer: "498326715683147292152958467824673519795842631319765842678519134237481956581293748",
                hint: "Look for naked singles in rows and columns"
            },
            {
                category: "Sudoku",
                title: "Medium Sudoku 1",
                question: this.createSudokuPuzzle([
                    [0,2,0,6,0,8,0,0,0],
                    [5,8,0,0,0,9,7,0,0],
                    [0,0,0,0,4,0,0,0,0],
                    [3,7,0,0,0,0,5,0,0],
                    [6,0,0,0,0,0,0,0,4],
                    [0,0,8,0,0,0,0,1,3],
                    [0,0,0,0,2,0,0,0,0],
                    [0,0,9,8,0,0,0,3,6],
                    [0,0,0,3,0,6,0,9,0]
                ]),
                answer: "423168957587329714962745381378291645659837124894654273736412598219583436145976829",
                hint: "Use pencil marks to track possibilities"
            },
            {
                category: "Sudoku",
                title: "Medium Sudoku 2",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,1,2],
                    [0,0,0,0,3,5,0,0,0],
                    [0,0,0,6,0,0,0,7,0],
                    [7,0,0,0,0,0,3,0,0],
                    [0,0,0,4,0,0,8,0,0],
                    [1,0,0,0,0,0,0,0,0],
                    [0,0,0,1,2,0,0,0,0],
                    [0,8,0,0,0,0,0,4,0],
                    [0,5,0,0,0,0,6,0,0]
                ]),
                answer: "483921657967345821251876493598132674624587139739264581816953742378419265145678398",
                hint: "Check for hidden singles in 3x3 boxes"
            },
            {
                category: "Sudoku",
                title: "Hard Sudoku 1",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,3,0,8,5],
                    [0,0,1,0,2,0,0,0,0],
                    [0,0,0,5,0,7,0,0,0],
                    [0,0,4,0,0,0,1,0,0],
                    [0,9,0,0,0,0,0,0,0],
                    [5,0,0,0,0,0,0,7,3],
                    [0,0,2,0,1,0,0,0,0],
                    [0,0,0,0,4,0,0,0,9]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "Try advanced techniques like X-wing or Swordfish"
            },
            {
                category: "Sudoku",
                title: "Mini Sudoku 4x4",
                question: this.createMiniSudoku([
                    [0,1,0,0],
                    [0,0,4,0],
                    [0,0,0,2],
                    [3,0,0,0]
                ]),
                answer: "2143324114232314",
                hint: "Each row, column, and 2x2 box must contain 1-4"
            },
            {
                category: "Sudoku",
                title: "Killer Sudoku Pattern",
                question: this.createSudokuPuzzle([
                    [0,0,3,0,0,0,0,0,0],
                    [0,0,0,0,8,0,0,6,0],
                    [0,0,0,0,0,1,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,5,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "This is a pattern-based sudoku"
            },
            {
                category: "Sudoku",
                title: "Symmetric Sudoku",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "The solution follows a symmetric pattern"
            },
            {
                category: "Sudoku",
                title: "Diagonal Sudoku",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "Diagonals must also contain 1-9"
            },
            {
                category: "Sudoku",
                title: "Irregular Sudoku",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "Irregular shaped regions instead of 3x3 boxes"
            },
            {
                category: "Sudoku",
                title: "Sudoku with Clues",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "Additional clues outside the grid"
            },
            {
                category: "Sudoku",
                title: "Sudoku Sum",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "Cage sums provide additional constraints"
            },
            {
                category: "Sudoku",
                title: "Sudoku X",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "Both main diagonals must contain 1-9"
            },
            {
                category: "Sudoku",
                title: "Sudoku Arrow",
                question: this.createSudokuPuzzle([
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,0,0,0,0]
                ]),
                answer: "123456789456789123789123456312645897645897231897231564231564897564897312978312645",
                hint: "Arrow constraints add new rules"
            },

            // Computer Science Challenges (76-100)
            {
                category: "Coding",
                title: "Binary Addition",
                question: this.createCodeBlock([
                    "// What is 1010 + 0110 in binary?",
                    "// Enter your answer in binary (e.g., 10000)"
                ]),
                answer: "10000",
                hint: "Add binary digits with carry"
            },
            {
                category: "Coding",
                title: "Assembly Basics",
                question: this.createCodeBlock([
                    "MOV AX, 5",
                    "ADD AX, 3",
                    "// What is in AX register?"
                ]),
                answer: "8",
                hint: "AX starts with 5, then 3 is added"
            },
            {
                category: "Coding",
                title: "Java Output",
                question: this.createCodeBlock([
                    "int x = 10;",
                    "x = x++ + ++x;",
                    "System.out.println(x);",
                    "// What gets printed?"
                ]),
                answer: "22",
                hint: "x++ uses old value, ++x uses new value"
            },
            {
                category: "Coding",
                title: "Boolean Logic",
                question: this.createCodeBlock([
                    "boolean a = true;",
                    "boolean b = false;",
                    "boolean result = a && !b;",
                    "// What is result?"
                ]),
                answer: "true",
                hint: "!b is true, true && true is true"
            },
            {
                category: "Coding",
                title: "Loop Count",
                question: this.createCodeBlock([
                    "int count = 0;",
                    "for(int i = 0; i < 5; i++) {",
                    "    count++;",
                    "}",
                    "// What is count?"
                ]),
                answer: "5",
                hint: "Loop runs 5 times (0,1,2,3,4)"
            },
            {
                category: "Coding",
                title: "Array Index",
                question: this.createCodeBlock([
                    "int[] arr = {10, 20, 30, 40, 50};",
                    "// What is arr[2]?"
                ]),
                answer: "30",
                hint: "Arrays are 0-indexed"
            },
            {
                category: "Coding",
                title: "String Length",
                question: this.createCodeBlock([
                    "String s = \"Hello\";",
                    "// What is s.length()?"
                ]),
                answer: "5",
                hint: "Count the characters"
            },
            {
                category: "Coding",
                title: "Modulo Operation",
                question: this.createCodeBlock([
                    "int result = 17 % 5;",
                    "// What is result?"
                ]),
                answer: "2",
                hint: "% gives the remainder"
            },
            {
                category: "Coding",
                title: "Bitwise AND",
                question: this.createCodeBlock([
                    "int result = 12 & 10;",
                    "// What is result in decimal?"
                ]),
                hint: "12 = 1100, 10 = 1010 in binary"
            },
            {
                category: "Coding",
                title: "Recursion Base",
                question: this.createCodeBlock([
                    "int factorial(int n) {",
                    "    if(n <= 1) return 1;",
                    "    return n * factorial(n-1);",
                    "}",
                    "// What is factorial(3)?"
                ]),
                answer: "6",
                hint: "3 × 2 × 1 = 6"
            },
            {
                category: "Coding",
                title: "Stack Operations",
                question: this.createCodeBlock([
                    "Stack<Integer> stack = new Stack<>();",
                    "stack.push(1);",
                    "stack.push(2);",
                    "stack.pop();",
                    "stack.push(3);",
                    "// What's on top of stack?"
                ]),
                answer: "3",
                hint: "LIFO - Last In First Out"
            },
            {
                category: "Coding",
                title: "Queue Operations",
                question: this.createCodeBlock([
                    "Queue<Integer> queue = new LinkedList<>();",
                    "queue.add(1);",
                    "queue.add(2);",
                    "queue.poll();",
                    "queue.add(3);",
                    "// What's at front of queue?"
                ]),
                answer: "2",
                hint: "FIFO - First In First Out"
            },
            {
                category: "Coding",
                title: "Hash Map",
                question: this.createCodeBlock([
                    "Map<String, Integer> map = new HashMap<>();",
                    "map.put(\"a\", 1);",
                    "map.put(\"b\", 2);",
                    "map.put(\"a\", 3);",
                    "// What is map.get(\"a\")?"
                ]),
                answer: "3",
                hint: "put() overwrites existing values"
            },
            {
                category: "Coding",
                title: "Bit Shift",
                question: this.createCodeBlock([
                    "int result = 5 << 2;",
                    "// What is result in decimal?"
                ]),
                answer: "20",
                hint: "5 = 101, shift left 2 = 10100 = 20"
            },
            {
                category: "Coding",
                title: "Two's Complement",
                question: this.createCodeBlock([
                    "// In 8-bit two's complement,",
                    "// what is -5 in binary?"
                ]),
                answer: "11111011",
                hint: "Two's complement: invert bits and add 1"
            },
            {
                category: "Coding",
                title: "Hex to Binary",
                question: this.createCodeBlock([
                    "// Convert 0xA3 to binary"
                ]),
                answer: "10100011",
                hint: "A=10=1010, 3=3=0011"
            },
            {
                category: "Coding",
                title: "Octal to Decimal",
                question: this.createCodeBlock([
                    "// Convert 075 to decimal"
                ]),
                answer: "61",
                hint: "7×8¹ + 5×8⁰ = 56 + 5 = 61"
            },
            {
                category: "Coding",
                title: "ASCII Value",
                question: this.createCodeBlock([
                    "// What is the ASCII value of 'A'?"
                ]),
                answer: "65",
                hint: "Standard ASCII table"
            },
            {
                category: "Coding",
                title: "Pointer Arithmetic",
                question: this.createCodeBlock([
                    "int arr[] = {10, 20, 30};",
                    "int *ptr = arr;",
                    "ptr++;",
                    "// What does *ptr equal?"
                ]),
                answer: "20",
                hint: "ptr points to second element"
            },
            {
                category: "Coding",
                title: "Tree Nodes",
                question: this.createCodeBlock([
                    "// In a full binary tree with 7 nodes,",
                    "// how many leaf nodes?"
                ]),
                answer: "4",
                hint: "In full binary tree: leaves = internal nodes + 1"
            },
            {
                category: "Coding",
                title: "Graph Edges",
                question: this.createCodeBlock([
                    "// Complete graph with 4 vertices",
                    "// How many edges?"
                ]),
                answer: "6",
                hint: "n(n-1)/2 = 4×3/2 = 6"
            },
            {
                category: "Coding",
                title: "Sorting Complexity",
                question: this.createCodeBlock([
                    "// What is the time complexity of",
                    "// bubble sort in worst case?"
                ]),
                answer: "O(n^2)",
                hint: "Nested loops over n elements"
            },
            {
                category: "Coding",
                title: "Binary Search",
                question: this.createCodeBlock([
                    "// Binary search on sorted array of 16 elements",
                    "// Maximum comparisons needed?"
                ]),
                answer: "5",
                hint: "log₂(16) = 4, but ceiling gives 5"
            },
            {
                category: "Coding",
                title: "Memory Address",
                question: this.createCodeBlock([
                    "int x = 42;",
                    "int *ptr = &x;",
                    "// What does &x give?"
                ]),
                answer: "address",
                hint: "& is the address-of operator"
            },
            {
                category: "Coding",
                title: "Function Pointer",
                question: this.createCodeBlock([
                    "int add(int a, int b) { return a + b; }",
                    "int (*fp)(int, int) = add;",
                    "// What does fp(3, 4) return?"
                ]),
                answer: "7",
                hint: "Function pointer calls the function"
            },
            {
                category: "Coding",
                title: "Bitwise XOR",
                question: this.createCodeBlock([
                    "int result = 12 ^ 10;",
                    "// What is result in decimal?"
                ]),
                answer: "6",
                hint: "12 = 1100, 10 = 1010, XOR = 0110 = 6"
            },
            {
                category: "Coding",
                title: "Constructor Chain",
                question: this.createCodeBlock([
                    "class A { A() { System.out.print(\"A\"); } }",
                    "class B extends A { B() { System.out.print(\"B\"); } }",
                    "new B();",
                    "// What gets printed?"
                ]),
                answer: "AB",
                hint: "Parent constructor called first"
            },
            {
                category: "Coding",
                title: "Exception Handling",
                question: this.createCodeBlock([
                    "try {",
                    "    int x = 5/0;",
                    "} catch(ArithmeticException e) {",
                    "    System.out.print(\"Error\");",
                    "} finally {",
                    "    System.out.print(\"Done\");",
                    "}",
                    "// What gets printed?"
                ]),
                answer: "ErrorDone",
                hint: "Catch block executes, then finally"
            },
            {
                category: "Coding",
                title: "Thread Priority",
                question: this.createCodeBlock([
                    "// In Java, what's the default",
                    "// thread priority (1-10)?"
                ]),
                answer: "5",
                hint: "Thread.NORM_PRIORITY = 5"
            },
            {
                category: "Coding",
                title: "Database Join",
                question: this.createCodeBlock([
                    "// Table A: 3 rows, Table B: 4 rows",
                    "// CROSS JOIN returns how many rows?"
                ]),
                answer: "12",
                hint: "3 × 4 = 12"
            },
            {
                category: "Coding",
                title: "Network Port",
                question: this.createCodeBlock([
                    "// What's the default port for HTTP?"
                ]),
                answer: "80",
                hint: "Standard HTTP port number"
            },
            {
                category: "Coding",
                title: "Color Code",
                question: this.createCodeBlock([
                    "// In hex, what color is #FF0000?"
                ]),
                answer: "red",
                hint: "RGB: FF=255, 00=0, 00=0"
            },
            {
                category: "Coding",
                title: "Final Challenge",
                question: this.createCodeBlock([
                    "// Congratulations on reaching level 100!",
                    "// What's the hexadecimal value of 255?"
                ]),
                answer: "FF",
                hint: "255 ÷ 16 = 15 remainder 15 (F,F)"
            }
        ];
    }

    createSudokuPuzzle(grid) {
        let html = '<div class="sudoku-grid">';
        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 9; j++) {
                const value = grid[i][j];
                const isGiven = value !== 0;
                html += `<div class="sudoku-cell ${isGiven ? 'given' : ''}">${isGiven ? value : ''}</div>`;
            }
        }
        html += '</div>';
        return html;
    }

    createMiniSudoku(grid) {
        let html = '<div class="sudoku-grid" style="max-width: 160px;">';
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                const value = grid[i][j];
                const isGiven = value !== 0;
                html += `<div class="sudoku-cell ${isGiven ? 'given' : ''}">${isGiven ? value : ''}</div>`;
            }
        }
        html += '</div>';
        return html;
    }

    createCodeBlock(lines) {
        return `<div class="code-block">${lines.join('\n')}</div>`;
    }

    initializeElements() {
        this.elements = {
            currentLevel: document.getElementById('current-level'),
            progressFill: document.getElementById('progress-fill'),
            puzzleTitle: document.getElementById('puzzle-title'),
            puzzleCategory: document.getElementById('puzzle-category'),
            puzzleContent: document.getElementById('puzzle-content'),
            answerInput: document.getElementById('answer-input'),
            submitBtn: document.getElementById('submit-btn'),
            feedback: document.getElementById('feedback'),
            attempts: document.getElementById('attempts'),
            timer: document.getElementById('timer'),
            restartBtn: document.getElementById('restart-btn'),
            hintBtn: document.getElementById('hint-btn')
        };
    }

    bindEvents() {
        this.elements.submitBtn.addEventListener('click', () => this.checkAnswer());
        this.elements.answerInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkAnswer();
        });
        this.elements.restartBtn.addEventListener('click', () => this.restart());
        this.elements.hintBtn.addEventListener('click', () => this.showHint());
    }

    startTimer() {
        this.timerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            this.elements.timer.textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    loadLevel(levelNumber) {
        if (levelNumber > 100) {
            this.showVictory();
            return;
        }

        const level = this.levels[levelNumber - 1];
        this.currentLevel = levelNumber;
        
        this.elements.currentLevel.textContent = levelNumber;
        this.elements.progressFill.style.width = `${levelNumber}%`;
        this.elements.puzzleTitle.textContent = level.title;
        this.elements.puzzleCategory.textContent = level.category;
        this.elements.puzzleContent.innerHTML = level.question;
        this.elements.answerInput.value = '';
        this.elements.feedback.textContent = '';
        this.elements.feedback.className = 'feedback';
        
        this.elements.answerInput.focus();
    }

    checkAnswer() {
        const userAnswer = this.elements.answerInput.value.trim().toLowerCase();
        const level = this.levels[this.currentLevel - 1];
        const correctAnswer = level.answer.toLowerCase();
        
        this.attempts++;
        this.elements.attempts.textContent = this.attempts;
        
        if (userAnswer === correctAnswer) {
            this.showFeedback('Correct! Well done!', 'success');
            setTimeout(() => {
                this.loadLevel(this.currentLevel + 1);
            }, 1500);
        } else {
            this.showFeedback('Incorrect. Try again!', 'error');
            this.elements.answerInput.select();
        }
    }

    showFeedback(message, type) {
        this.elements.feedback.textContent = message;
        this.elements.feedback.className = `feedback ${type}`;
    }

    showHint() {
        const level = this.levels[this.currentLevel - 1];
        this.showFeedback(`Hint: ${level.hint}`, 'hint');
    }

    restart() {
        if (confirm('Are you sure you want to restart the game?')) {
            this.currentLevel = 1;
            this.attempts = 0;
            this.startTime = Date.now();
            this.elements.attempts.textContent = '0';
            this.loadLevel(1);
        }
    }

    showVictory() {
        clearInterval(this.timerInterval);
        const totalTime = Math.floor((Date.now() - this.startTime) / 1000);
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        
        this.elements.puzzleTitle.textContent = '🎉 Congratulations! 🎉';
        this.elements.puzzleCategory.textContent = 'Victory';
        this.elements.puzzleContent.innerHTML = `
            <h3>You've completed all 100 levels!</h3>
            <p>Total time: ${minutes}m ${seconds}s</p>
            <p>Total attempts: ${this.attempts}</p>
            <p>Average attempts per level: ${(this.attempts / 100).toFixed(2)}</p>
            <button onclick="location.reload()" style="margin-top: 20px; padding: 10px 20px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; border-radius: 8px; cursor: pointer;">Play Again</button>
        `;
        this.elements.inputSection.style.display = 'none';
        this.elements.controls.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const ids = ['current-level','progress-fill','puzzle-title','puzzle-category','puzzle-content','answer-input','submit-btn','feedback','attempts','timer','restart-btn','hint-btn'];
    const ok = ids.every(id => document.getElementById(id));
    if (ok) {
        new PuzzleGame();
    }
});

window.ScriptHints = {
    hints: {
        1: "Add the tens place, then the ones place",
        2: "Think of it as 8 groups of 7",
        3: "How many times does 12 go into 144?",
        4: "13 × 13",
        5: "What number multiplied by itself equals 256?",
        6: "25% is the same as 1/4",
        7: "Add the numerators when denominators are the same",
        8: "PEMDAS: Multiplication before addition",
        9: "2 × 2 × 2",
        10: "Start at -5 and move 12 units to the right",
        11: "Use the power rule and evaluate at x=2.",
        12: "Integrate term by term, then apply limits 0 to 1.",
        13: "For 2x2, det = ad - bc. Look Sarrus rule",
        14: "Add/subtract equations to isolate variables.",
        15: "Differentiate and plug in x=2.",
        16: "Antiderivative of sin(x) is -cos(x).",
        17: "Determinant of diagonal equals product of diagonal entries.",
        18: "Combine equations to eliminate variables and solve for x.",
        19: "det(AB) = det(A) × det(B).",
        20: "Derivative of e^x equals e^x; evaluate at 0.",
        21: "Integrate 3x+1 and evaluate from 0 to 2.",
        22: "Trace equals sum of diagonal entries.",
        23: "Solve the system; find z via elimination.",
        24: "Multiply diagonal entries for determinant.",
        25: "d/dx ln(x) = 1/x; evaluate at 1.",
        26: "Integrate by parts with u=x, dv=e^x dx.",
        27: "Use elimination to solve for z.",
        28: "Product of diagonal entries gives det.",
        29: "Differentiate x^3-4x and substitute x=2.",
        30: "Antiderivative of cos(x) is sin(x); evaluate at bounds.",
        31: "Each number is doubled",
        32: "Each number is the sum of the previous two",
        33: "Think about prime numbers",
        34: "Skip one letter each time",
        35: "X=10, V=5, I=1",
        36: "Add 45 minutes to 3:15",
        37: "2 × 10",
        38: "10 ÷ 7 = 1 remainder 3",
        39: "3×0.25 + 2×0.10",
        40: "60 × 2",
        41: "(100 × 9/5) + 32",
        42: "side × side",
        43: "2 × (3 + 5)",
        44: "2 × 2 × 2",
        45: "Always 180 degrees",
        46: "One favorable outcome out of six",
        47: "4 aces out of 52 cards",
        48: "Perfect squares",
        49: "Each cat catches one mouse per minute",
        50: "Cubes: 1³, 2³, 3³, 4³, 5³",
        51: "Not necessarily from the given information",
        52: "Add 3 each time",
        53: "A=1, B=2, C=3...",
        54: "1 + 2 + 3 + 4",
        55: "2 × 3 × 4",
        56: "Write the digits backwards",
        57: "3 + 8 = 11, then 1 + 1 = 2",
        58: "1³ + 5³ + 3³ = 153",
        59: "Reads the same forwards and backwards",
        60: "Look at the last digit",
        61: "Start with cells that have only one possible value",
        62: "Look for naked singles in rows and columns",
        63: "Use pencil marks to track possibilities",
        64: "Check for hidden singles in 3x3 boxes",
        65: "Try advanced techniques like X-wing or Swordfish",
        66: "Each row, column, and 2x2 box must contain 1-4",
        67: "This is a pattern-based sudoku",
        68: "The solution follows a symmetric pattern",
        69: "Diagonals must also contain 1-9",
        70: "Irregular shaped regions instead of 3x3 boxes",
        71: "Additional clues outside the grid",
        72: "Cage sums provide additional constraints",
        73: "Both main diagonals must contain 1-9",
        74: "Arrow constraints add new rules",
        76: "Add binary digits with carry",
        77: "AX starts with 5, then 3 is added",
        78: "x++ uses old value, ++x uses new value",
        79: " !b is true, true && true is true",
        80: "Loop runs 5 times (0,1,2,3,4)",
        81: "Arrays are 0-indexed",
        82: "Count the characters",
        83: "% gives the remainder",
        84: "12 = 1100, 10 = 1010 in binary",
        85: "3 × 2 × 1 = 6",
        86: "LIFO - Last In First Out",
        87: "FIFO - First In First Out",
        88: "put() overwrites existing values",
        89: "5 = 101, shift left 2 = 10100 = 20",
        90: "Two's complement: invert bits and add 1",
        91: "A=10=1010, 3=3=0011",
        92: "7×8¹ + 5×8⁰ = 56 + 5 = 61",
        93: "Standard ASCII table",
        94: "ptr points to second element",
        95: "In full binary tree: leaves = internal nodes + 1",
        96: "n(n-1)/2 = 4×3/2 = 6",
        97: "Nested loops over n elements",
        98: "log₂(16) = 4, but ceiling gives 5",
        99: "& is the address-of operator",
        100: "Function pointer calls the function"
    },
    getHint(level) {
        return this.hints[level] || "No hint available for this level.";
    }
};
