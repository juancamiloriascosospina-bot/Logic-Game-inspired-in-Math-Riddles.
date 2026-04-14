class MathLogicGame {
    constructor() {
        this.currentLevel = 1;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.streak = 0;
        this.maxStreak = 0;
        this.puzzles = this.generatePuzzles();
        this.sudokuGrid = null;
        this.selectedSudokuCell = null;
        this.startTime = Date.now();
        this.timerInterval = null;
        this.unlockedLevels = [1]; // Start with only level 1 unlocked
        this.completedLevels = []; // Track which levels have been completed
        
        this.loadProgress();
        this.init();
    }

    generatePuzzles() {
        return [
            // Math Puzzles (1-30)
            {
                level: 1,
                category: "Math",
                question: "What is 15 + 27?",
                answer: "42",
                type: "basic"
            },
            {
                level: 2,
                category: "Math", 
                question: "What is 8 × 9?",
                answer: "72",
                type: "basic"
            },
            {
                level: 3,
                category: "Math",
                question: "What is 144 ÷ 12?",
                answer: "12",
                type: "basic"
            },
            {
                level: 4,
                category: "Math",
                question: "What is 25% of 80?",
                answer: "20",
                type: "percentage"
            },
            {
                level: 5,
                category: "Math",
                question: "If x + 7 = 15, what is x?",
                answer: "8",
                type: "algebra"
            },
            {
                level: 6,
                category: "Math",
                question: "What is the square root of 169?",
                answer: "13",
                type: "geometry"
            },
            {
                level: 7,
                category: "Math",
                question: "What is 2³ (2 to the power of 3)?",
                answer: "8",
                type: "exponents"
            },
            {
                level: 8,
                category: "Math",
                question: "A triangle has angles 65° and 45°. What is the measure of the third angle?",
                answer: "70",
                type: "geometry",
                hasVisual: false
            },
            {
                level: 9,
                category: "Math",
                question: "What is 15% of 200?",
                answer: "30",
                type: "percentage"
            },
            {
                level: 10,
                category: "Math",
                question: "Evaluate the following integral 1∫3 (4x+3)dx",
                answer: "22",
                type: "algebra"
            },
            {
                level: 11,
                category: "Math",
                question: "Compute d/dx of 3x^2 + 5x at x = 2",
                answer: "17",
                type: "calculus"
            },
            {
                level: 12,
                category: "Math",
                question: "Evaluate the definite integral from 0 to 1 of (4x + 3) dx",
                answer: "5",
                type: "calculus"
            },
            {
                level: 13,
                category: "Math",
                question: "Find det([[3,2],[1,4]])",
                answer: "10",
                type: "linear_algebra"
            },
            {
                level: 14,
                category: "Math",
                question: "Solve: x + y + z = 6; x + y - z = 2; x - y + z = 4. What is z?",
                answer: "2",
                type: "systems"
            },
            {
                level: 15,
                category: "Math",
                question: "Compute d/dx of 4x^3 - x at x = 2",
                answer: "47",
                type: "calculus"
            },
            {
                level: 16,
                category: "Math",
                question: "Evaluate the definite integral from 0 to pi of sin(x) dx",
                answer: "2",
                type: "calculus"
            },
            {
                level: 17,
                category: "Math",
                question: "Find det of diag(1,2,3)",
                answer: "6",
                type: "linear_algebra"
            },
            {
                level: 18,
                category: "Math",
                question: "Solve: x + y + z = 12; x - y + z = 8; 2x + y + z = 14. What is x?",
                answer: "2",
                type: "systems"
            },
            {
                level: 19,
                category: "Math",
                question: "Let A=[[1,2],[0,1]], B=[[3,0],[4,1]]. What is det(A·B)?",
                answer: "3",
                type: "linear_algebra"
            },
            {
                level: 20,
                category: "Math",
                question: "Compute derivative of e^x at x = 0",
                answer: "1",
                type: "calculus"
            },
            {
                level: 21,
                category: "Math",
                question: "Evaluate the definite integral from 0 to 2 of (3x + 1) dx",
                answer: "8",
                type: "calculus"
            },
            {
                level: 22,
                category: "Math",
                question: "Find the trace of [[1,0,0],[0,2,0],[0,0,3]]",
                answer: "6",
                type: "linear_algebra"
            },
            {
                level: 23,
                category: "Math",
                question: "Solve: x + y + z = 9; x - y + z = 5; 2x + y + z = 13. What is z?",
                answer: "3",
                type: "systems"
            },
            {
                level: 24,
                category: "Math",
                question: "Find det([[2,0,0],[0,3,0],[0,0,4]])",
                answer: "24",
                type: "linear_algebra"
            },
            {
                level: 25,
                category: "Math",
                question: "Compute d/dx of ln(x) at x = 1",
                answer: "1",
                type: "calculus"
            },
            {
                level: 26,
                category: "Math",
                question: "Evaluate the definite integral ∫ from 0 to 1 of x·e^x dx",
                answer: "1",
                type: "calculus"
            },
            {
                level: 27,
                category: "Math",
                question: "Solve: x + y + z = 6; x + 2y + 3z = 14; 2x + y + z = 7. What is z?",
                answer: "3",
                type: "systems"
            },
            {
                level: 28,
                category: "Math",
                question: "Find det([[2,0,0],[0,3,0],[0,0,5]])",
                answer: "30",
                type: "linear_algebra"
            },
            {
                level: 29,
                category: "Math",
                question: "Compute d/dx of x^3 - 4x at x = 2",
                answer: "8",
                type: "calculus"
            },
            {
                level: 30,
                category: "Math",
                question: "Evaluate the definite integral from 0 to pi/2 of cos(x) dx",
                answer: "1",
                type: "calculus"
            },

            // Logic Puzzles (31-60)
            {
                level: 31,
                category: "Logic",
                question: "If all roses are flowers and some flowers fade quickly, can we conclude that some roses fade quickly?",
                answer: "no",
                type: "reasoning"
            },
            {
                level: 32,
                category: "Logic",
                question: "Complete the sequence: 2, 4, 8, 16, ?",
                answer: "32",
                type: "sequence"
            },
            {
                level: 33,
                category: "Logic",
                question: "If A = 1, B = 2, C = 3, what is the value of 'CAT'?",
                answer: "24",
                type: "pattern"
            },
            {
                level: 34,
                category: "Logic",
                question: "Which number comes next: 1, 1, 2, 3, 5, 8, ?",
                answer: "13",
                type: "sequence"
            },
            {
                level: 35,
                category: "Logic",
                question: "If it takes 5 machines 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?",
                answer: "5",
                type: "reasoning"
            },
            {
                level: 36,
                category: "Logic",
                question: "Complete: O, T, T, F, F, S, S, ?",
                answer: "E",
                type: "pattern"
            },
            {
                level: 37,
                category: "Logic",
                question: "If 3 + 4 = 19, 5 + 6 = 41, then 7 + 8 = ?",
                answer: "63",
                type: "pattern"
            },
            {
                level: 38,
                category: "Logic",
                question: "Which is heavier: a pound of feathers or a pound of gold?",
                answer: "same",
                type: "riddle"
            },
            {
                level: 39,
                category: "Logic",
                question: "If 7=50, 8=65, 9=82... 13=?",
                answer: "170",
                type: "pattern"
            },
            {
                level: 40,
                category: "Logic",
                question: "Complete the pattern: 1, 4, 9, 16, 25, ?",
                answer: "36",
                type: "sequence"
            },
            {
                level: 41,
                category: "Logic",
                question: "If all birds can fly and penguins are birds, what can we conclude?",
                answer: "contradiction",
                type: "reasoning"
            },
            {
                level: 42,
                category: "Logic",
                question: "What comes next: M, T, W, T, F, ?",
                answer: "S",
                type: "pattern"
            },
            {
                level: 43,
                category: "Logic",
                question: "If 2 = 6, 3 = 12, 4 = 20, then 5 = ?",
                answer: "30",
                type: "pattern"
            },
            {
                level: 44,
                category: "Logic",
                question: "A man has 5 sons. Each son has 1 sister. How many children does he have?",
                answer: "6",
                type: "riddle"
            },
            {
                level: 45,
                category: "Logic",
                question: "Complete: 3, 6, 18, 72, ?",
                answer: "360",
                type: "sequence"
            },
            {
                level: 46,
                category: "Logic",
                question: "If some cats are black and all black things are dark, what can we conclude?",
                answer: "somecatsdark",
                type: "reasoning"
            },
            {
                level: 47,
                category: "Logic",
                question: "What comes next: J, F, M, A, M, J, ?",
                answer: "J",
                type: "pattern"
            },
            {
                level: 48,
                category: "Logic",
                question: "If 1 = 5, 2 = 25, 3 = 125, then 4 = ?",
                answer: "625",
                type: "pattern"
            },
            {
                level: 49,
                category: "Logic",
                question: "How many months have 28 days?",
                answer: "12",
                type: "riddle"
            },
            {
                level: 50,
                category: "Logic",
                question: "Complete: 1, 2, 4, 7, 11, 16, ?",
                answer: "22",
                type: "sequence"
            },
            {
                level: 51,
                category: "Logic",
                question: "If all students learn and some people are students, what can we conclude?",
                answer: "somepeoplelearn",
                type: "reasoning"
            },
            {
                level: 52,
                category: "Logic",
                question: "What comes next: A, E, I, M, Q, ?",
                answer: "U",
                type: "pattern"
            },
            {
                level: 53,
                category: "Logic",
                question: "If 6 + 4 = 210, 7 + 3 = 410, then 8 + 2 = ?",
                answer: "610",
                type: "pattern"
            },
            {
                level: 54,
                category: "Logic",
                question: "I have cities but no houses, forests but no trees, water but no fish. What am I?",
                answer: "map",
                type: "riddle"
            },
            {
                level: 55,
                category: "Logic",
                question: "Complete: 2, 3, 5, 7, 11, 13, ?",
                answer: "17",
                type: "sequence"
            },
            {
                level: 56,
                category: "Logic",
                question: "If no reptiles are mammals and all snakes are reptiles, what can we conclude?",
                answer: "snakesnotmammals",
                type: "reasoning"
            },
            {
                level: 57,
                category: "Logic",
                question: "What comes next: 8, 5, 4, 9, 1, 7, ?",
                answer: "6",
                type: "pattern"
            },
            {
                level: 58,
                category: "Logic",
                question: "If 3 × 4 = 12, 4 × 5 = 20, then 5 × 6 = ?",
                answer: "30",
                type: "pattern"
            },
            {
                level: 59,
                category: "Logic",
                question: "The more you take, the more you leave behind. What am I?",
                answer: "footsteps",
                type: "riddle"
            },
            {
                level: 60,
                category: "Logic",
                question: "Complete: 1, 8, 27, 64, 125, ?",
                answer: "216",
                type: "sequence"
            },

            // Sudoku Level (61)
            {
                level: 61,
                category: "Sudoku",
                question: "Solve this Sudoku puzzle. Enter the missing number in the highlighted cell.",
                answer: "7",
                type: "sudoku",
                puzzle: [
                    [5,3,0,0,7,0,0,0,0],
                    [6,0,0,1,9,5,0,0,0],
                    [0,9,8,0,0,0,0,6,0],
                    [8,0,0,0,6,0,0,0,3],
                    [4,0,0,8,0,3,0,0,1],
                    [7,0,0,0,2,0,0,0,6],
                    [0,6,0,0,0,0,2,8,0],
                    [0,0,0,4,1,9,0,0,5],
                    [0,0,0,0,8,0,0,7,9]
                ],
                highlightedCell: {row: 0, col: 2}
            },

            // Computer Science Challenges (62-100)
            {
                level: 62,
                category: "Computer Science",
                question: "What is the binary representation of decimal 10?",
                answer: "1010",
                type: "binary"
            },
            {
                level: 63,
                category: "Computer Science",
                question: "Convert hexadecimal FF to decimal.",
                answer: "255",
                type: "hexadecimal"
            },
            {
                level: 64,
                category: "Computer Science",
                question: "What is 1010 (binary) + 1100 (binary) in decimal?",
                answer: "22",
                type: "binary"
            },
            {
                level: 65,
                category: "Computer Science",
                question: "In ASCII, what decimal value represents 'A'?",
                answer: "65",
                type: "ascii"
            },
            {
                level: 66,
                category: "Computer Science",
                question: "What is the result of 5 << 2 (left shift) in decimal?",
                answer: "20",
                type: "bitwise"
            },
            {
                level: 67,
                category: "Computer Science",
                question: "What is the hexadecimal value of decimal 42?",
                answer: "2A",
                type: "hexadecimal"
            },
            {
                level: 68,
                category: "Computer Science",
                question: "In assembly: MOV AX, 5; ADD AX, 3; What is in AX?",
                answer: "8",
                type: "assembly"
            },
            {
                level: 69,
                category: "Computer Science",
                question: "What is 12 AND 5 (bitwise AND) in decimal?",
                answer: "4",
                type: "bitwise"
            },
            {
                level: 70,
                category: "Computer Science",
                question: "Convert octal 17 to decimal.",
                answer: "15",
                type: "octal"
            },
            {
                level: 71,
                category: "Computer Science",
                question: "Write Java code to increment variable x by 1 and print the result.",
                answer: "x++; System.out.println(x);",
                type: "java"
            },
            {
                level: 72,
                category: "Computer Science",
                question: "What is the binary complement of 1010?",
                answer: "0110",
                type: "binary"
            },
            {
                level: 73,
                category: "Computer Science",
                question: "In assembly: MOV BX, 10; SUB BX, 3; What is in BX?",
                answer: "7",
                type: "assembly"
            },
            {
                level: 74,
                category: "Computer Science",
                question: "What is 8 XOR 3 (bitwise XOR) in decimal?",
                answer: "11",
                type: "bitwise"
            },
            {
                level: 75,
                category: "Computer Science",
                question: "Convert decimal 100 to binary.",
                answer: "1100100",
                type: "binary"
            },
            {
                level: 76,
                category: "Computer Science",
                question: "Write Java code to perform logical AND operation on boolean a=true and b=false.",
                answer: "boolean result = a && b;",
                type: "java"
            },
            {
                level: 77,
                category: "Computer Science",
                question: "What is the decimal value of binary 1111?",
                answer: "15",
                type: "binary"
            },
            {
                level: 78,
                category: "Computer Science",
                question: "In assembly: MOV CX, 4; SHL CX, 1; What is in CX?",
                answer: "8",
                type: "assembly"
            },
            {
                level: 79,
                category: "Computer Science",
                question: "What is 15 OR 5 (bitwise OR) in decimal?",
                answer: "15",
                type: "bitwise"
            },
            {
                level: 80,
                category: "Computer Science",
                question: "Convert hexadecimal 1A to decimal.",
                answer: "26",
                type: "hexadecimal"
            },
            {
                level: 81,
                category: "Computer Science",
                question: "Write Java code to get the length of an array named arr.",
                answer: "arr.length",
                type: "java"
            },
            {
                level: 82,
                category: "Computer Science",
                question: "What is the two's complement of 5 (4-bit)?",
                answer: "1011",
                type: "binary"
            },
            {
                level: 83,
                category: "Computer Science",
                question: "In assembly: MOV DX, 6; MUL DX, 7; What is in DX?",
                answer: "42",
                type: "assembly"
            },
            {
                level: 84,
                category: "Computer Science",
                question: "What is NOT 12 (bitwise NOT) in 8-bit?",
                answer: "11110011",
                type: "bitwise"
            },
            {
                level: 85,
                category: "Computer Science",
                question: "Convert decimal 255 to hexadecimal.",
                answer: "FF",
                type: "hexadecimal"
            },
            {
                level: 86,
                category: "Computer Science",
                question: "Write Java code to get the length of a string variable named s.",
                answer: "s.length()",
                type: "java"
            },
            {
                level: 87,
                category: "Computer Science",
                question: "What is 1100 (binary) >> 1 (right shift) in decimal?",
                answer: "6",
                type: "binary"
            },
            {
                level: 88,
                category: "Computer Science",
                question: "In assembly: MOV AX, 100; DIV AX, 4; What is in AX?",
                answer: "25",
                type: "assembly"
            },
            {
                level: 89,
                category: "Computer Science",
                question: "What is 7 AND 3 (bitwise AND) in decimal?",
                answer: "3",
                type: "bitwise"
            },
            {
                level: 90,
                category: "Computer Science",
                question: "Convert octal 77 to decimal.",
                answer: "63",
                type: "octal"
            },
            {
                level: 91,
                category: "Computer Science",
                question: "Write Java code to calculate remainder of x divided by 3.",
                answer: "x %= 3",
                type: "java"
            },
            {
                level: 92,
                category: "Computer Science",
                question: "What is the decimal value of hexadecimal B0?",
                answer: "176",
                type: "hexadecimal"
            },
            {
                level: 93,
                category: "Computer Science",
                question: "What is 10101 (binary) in decimal?",
                answer: "21",
                type: "binary"
            },
            {
                level: 94,
                category: "Computer Science",
                question: "In assembly: MOV SI, 5; ADD SI, SI; What is in SI?",
                answer: "10",
                type: "assembly"
            },
            {
                level: 95,
                category: "Computer Science",
                question: "What is 12 XOR 7 (bitwise XOR) in decimal?",
                answer: "11",
                type: "bitwise"
            },
            {
                level: 96,
                category: "Computer Science",
                question: "Convert decimal 64 to octal.",
                answer: "100",
                type: "octal"
            },
            {
                level: 97,
                category: "Computer Science",
                question: "Write Java code to perform logical NOT operation on boolean variable a.",
                answer: "!a",
                type: "java"
            },
            {
                level: 98,
                category: "Computer Science",
                question: "What is the decimal value of binary 100000?",
                answer: "32",
                type: "binary"
            },
            {
                level: 99,
                category: "Computer Science",
                question: "In assembly: MOV AX, 15; AND AX, 7; What is in AX?",
                answer: "7",
                type: "assembly"
            },
            {
                level: 100,
                category: "Computer Science",
                question: "What is 16 OR 3 (bitwise OR) in decimal?",
                answer: "19",
                type: "bitwise"
            }
        ];
    }

    init() {
        this.loadLevel();
        this.updateStats();
        this.startTimer();
    }

    loadLevel() {
        const puzzle = this.puzzles[this.currentLevel - 1];
        const container = document.getElementById('puzzleContainer');
        
        // Update level display
        const completed = this.completedLevels.length;
        document.getElementById('currentLevel').textContent = `Completed ${completed} (${Math.round((completed / 100) * 100)}%)`;
        document.getElementById('progressBar').style.width = `${completed}%`;
        
        // Clear previous content
        container.innerHTML = '';
        
        // Add animation class
        container.classList.remove('puzzle-container');
        void container.offsetWidth; // Trigger reflow
        container.classList.add('puzzle-container');
        
        if (puzzle.type === 'sudoku') {
            this.renderSudokuPuzzle(puzzle);
        } else if (puzzle.category === 'Computer Science') {
            this.renderCSPuzzle(puzzle);
        } else {
            this.renderRegularPuzzle(puzzle);
        }
        
        // Clear input and feedback
        document.getElementById('answerInput').value = '';
        document.getElementById('feedback').classList.add('hidden');
        document.getElementById('answerInput').focus();
    }

    renderRegularPuzzle(puzzle) {
        const container = document.getElementById('puzzleContainer');
        
        let puzzleContent = `
            <div class="text-center">
                <div class="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                    ${puzzle.category}
                </div>
                <h2 class="text-2xl font-bold text-white mb-4">Level ${puzzle.level}</h2>
                <div class="bg-gray-800 rounded-lg p-6 shadow-lg border border-purple-500/30">
        `;
        
        if (puzzle.hasVisual && puzzle.visualContent) {
            puzzleContent += puzzle.visualContent;
        } else {
            puzzleContent += `
                    <p class="text-lg text-gray-300 leading-relaxed">${puzzle.question}</p>
                </div>`;
        }
        
        puzzleContent += `
            </div>
        `;
        
        container.innerHTML = puzzleContent;
    }

    renderSudokuPuzzle(puzzle) {
        const container = document.getElementById('puzzleContainer');
        this.sudokuGrid = JSON.parse(JSON.stringify(puzzle.puzzle));
        
        let sudokuHTML = `
            <div class="text-center">
                <div class="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                    ${puzzle.category}
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-4">Level ${puzzle.level}</h2>
                <p class="text-gray-600 mb-6">Enter the missing number in the highlighted cell</p>
                <div class="sudoku-grid">
        `;
        
        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 9; j++) {
                const isHighlighted = i === puzzle.highlightedCell.row && j === puzzle.highlightedCell.col;
                const value = this.sudokuGrid[i][j];
                const isEmpty = value === 0;
                
                sudokuHTML += `
                    <div class="sudoku-cell ${isHighlighted ? 'selected' : ''}" 
                         data-row="${i}" data-col="${j}">
                        ${isEmpty ? (isHighlighted ? '?' : '') : value}
                    </div>
                `;
            }
        }
        
        sudokuHTML += `
                </div>
            </div>
        `;
        
        container.innerHTML = sudokuHTML;
    }

    renderCSPuzzle(puzzle) {
        const container = document.getElementById('puzzleContainer');
        
        let codeContent = '';
        if (puzzle.type === 'assembly') {
            // Extract assembly code from the question
            const questionLines = puzzle.question.split('\n');
            codeContent = `
                <div class="code-editor">
                    ${questionLines.map(line => {
                        if (line.trim().startsWith(';')) {
                            return `<span class="comment">${line}</span><br>`;
                        } else if (line.includes('MOV') || line.includes('ADD') || line.includes('SUB') || 
                                 line.includes('MUL') || line.includes('DIV') || line.includes('SHL') || 
                                 line.includes('AND')) {
                            const parts = line.trim().split(/\s+/);
                            return `<span class="keyword">${parts[0]}</span> <span class="string">${parts[1]}</span>, <span class="number">${parts[2]}</span><br>`;
                        } else {
                            return line + '<br>';
                        }
                    }).join('')}
                </div>
            `;
        } else if (puzzle.type === 'java') {
            // Extract Java code from question
            const questionLines = puzzle.question.split('\n');
            codeContent = `
                <div class="code-editor">
                    ${questionLines.map(line => {
                        // Highlight Java keywords
                        let highlightedLine = line;
                        const keywords = ['public', 'class', 'static', 'void', 'int', 'boolean', 'String', 'System.out.println', 'new'];
                        
                        keywords.forEach(keyword => {
                            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
                            highlightedLine = highlightedLine.replace(regex, `<span class="keyword">${keyword}</span>`);
                        });
                        
                        // Highlight strings and numbers
                        highlightedLine = highlightedLine.replace(/"([^"]*)"/g, '<span class="string">"$1"</span>');
                        highlightedLine = highlightedLine.replace(/\b(\d+)\b/g, '<span class="number">$1</span>');
                        
                        return highlightedLine + '<br>';
                    }).join('')}
                </div>
            `;
        }
        
        container.innerHTML = `
            <div class="text-center">
                <div class="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                    ${puzzle.category}
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-4">Level ${puzzle.level}</h2>
                <div class="bg-white rounded-lg p-6 shadow-lg">
                    <p class="text-lg text-gray-700 mb-4">${puzzle.question}</p>
                    ${codeContent}
                </div>
            </div>
        `;
    }

    checkAnswer() {
        const userAnswer = document.getElementById('answerInput').value.trim().toLowerCase();
        const puzzle = this.puzzles[this.currentLevel - 1];
        const correctAnswer = puzzle.answer.toLowerCase();
        const feedback = document.getElementById('feedback');
        
        let isCorrect = false;
        
        // Special handling for level 46 - accept any answer containing "cats" and "dark"
        if (this.currentLevel === 46) {
            isCorrect = userAnswer.includes('cats') && userAnswer.includes('dark');
        } else {
            isCorrect = userAnswer === correctAnswer;
        }
        
        if (isCorrect) {
            this.handleCorrectAnswer(feedback);
        } else {
            this.handleWrongAnswer(feedback);
        }
    }

    handleCorrectAnswer(feedback) {
        feedback.textContent = "🎉 Correct! Well done!";
        feedback.className = "mt-4 text-center font-medium text-green-600";
        feedback.classList.remove('hidden');
        
        // Only increment stats if this level hasn't been completed before
        const isFirstTimeCompletion = !this.completedLevels.includes(this.currentLevel);
        
        if (isFirstTimeCompletion) {
            this.correctAnswers++;
            this.streak++;
            if (this.streak > this.maxStreak) {
                this.maxStreak = this.streak;
            }
            
            // Unlock next level
            if (!this.unlockedLevels.includes(this.currentLevel + 1) && this.currentLevel < 100) {
                this.unlockedLevels.push(this.currentLevel + 1);
            }
            
            // Mark this level as completed
            this.completedLevels.push(this.currentLevel);
        }
        
        document.getElementById('answerInput').classList.add('correct-answer');
        
        setTimeout(() => {
            document.getElementById('answerInput').classList.remove('correct-answer');
            if (this.currentLevel < 100) {
                this.currentLevel++;
                this.loadLevel();
            } else {
                this.showGameComplete();
            }
            this.updateStats();
            this.saveProgress(); // Save progress after completing level
        }, 1500);
    }

    handleWrongAnswer(feedback) {
        feedback.textContent = "❌ Try again!";
        feedback.className = "mt-4 text-center font-medium text-red-600";
        feedback.classList.remove('hidden');
        
        this.wrongAnswers++;
        this.streak = 0;
        
        document.getElementById('answerInput').classList.add('wrong-answer');
        
        setTimeout(() => {
            document.getElementById('answerInput').classList.remove('wrong-answer');
        }, 500);
        this.saveProgress(); // Save progress after wrong answer
    }

    updateStats() {
        const completed = this.completedLevels.length;
        const badge = document.getElementById('currentLevel');
        if (badge) {
            badge.textContent = `Completed ${completed} (${Math.round((completed / 100) * 100)}%)`;
        }
        const bar = document.getElementById('progressBar');
        if (bar) {
            bar.style.width = `${completed}%`;
        }
    }

    showHint() {
        const puzzle = this.puzzles[this.currentLevel - 1];
        let hint = '';
        if (window.ScriptHints && typeof window.ScriptHints.getHint === 'function') {
            hint = window.ScriptHints.getHint(this.currentLevel);
        } else if (puzzle && puzzle.hint) {
            hint = puzzle.hint;
        }
        const feedback = document.getElementById('feedback');
        feedback.textContent = hint ? `Hint: ${hint}` : 'No hint available.';
        feedback.className = "mt-4 text-center font-medium text-yellow-500";
        feedback.classList.remove('hidden');
    }
    startTimer() {
        this.timerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            document.getElementById('timer').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    saveProgress() {
        const progress = {
            currentLevel: this.currentLevel,
            correctAnswers: this.correctAnswers,
            wrongAnswers: this.wrongAnswers,
            maxStreak: this.maxStreak,
            unlockedLevels: this.unlockedLevels,
            completedLevels: this.completedLevels,
            timestamp: Date.now()
        };
        localStorage.setItem('mathLogicGameProgress', JSON.stringify(progress));
    }

    loadProgress() {
        const saved = localStorage.getItem('mathLogicGameProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            this.currentLevel = progress.currentLevel || 1;
            this.correctAnswers = progress.correctAnswers || 0;
            this.wrongAnswers = progress.wrongAnswers || 0;
            this.maxStreak = progress.maxStreak || 0;
            this.unlockedLevels = progress.unlockedLevels || [1];
            this.completedLevels = progress.completedLevels || [];
            
            // Calculate session start time
            this.startTime = Date.now();
        }
    }

    
    showLevelGrid() {
        const modal = document.getElementById('levelGridModal');
        const grid = document.getElementById('levelGrid');
        
        // Generate level grid
        grid.innerHTML = '';
        for (let i = 1; i <= 100; i++) {
            const isCompleted = this.completedLevels.includes(i);
            const isCurrent = i === this.currentLevel;
            
            let buttonClass = 'p-4 rounded-lg font-semibold transition-all ';
            
            if (isCompleted) {
                buttonClass += 'bg-green-600 text-white hover:bg-green-700 ';
            } else {
                buttonClass += 'bg-gray-700 text-white hover:bg-gray-600 ';
            }
            if (isCurrent) {
                buttonClass += 'ring-2 ring-purple-400 ';
            }
            
            const levelButton = document.createElement('button');
            levelButton.className = buttonClass;
            levelButton.textContent = i;
            levelButton.onclick = () => this.selectLevel(i);
            
            grid.appendChild(levelButton);
        }
        
        // Show modal
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }

    hideLevelGrid() {
        const modal = document.getElementById('levelGridModal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    selectLevel(level) {
        this.currentLevel = level;
        this.hideLevelGrid();
        this.loadLevel();
    }

    showGameComplete() {
        const container = document.getElementById('puzzleContainer');
        container.innerHTML = `
            <div class="text-center">
                <div class="text-6xl mb-6">🏆</div>
                <h2 class="text-3xl font-bold text-gray-800 mb-4">Congratulations!</h2>
                <p class="text-xl text-gray-600 mb-6">You've completed all 100 levels!</p>
                <div class="bg-white rounded-lg p-6 shadow-lg">
                    <div class="grid grid-cols-3 gap-4 mb-6">
                        <div>
                            <div class="text-2xl font-bold text-green-600">${this.correctAnswers}</div>
                            <div class="text-sm text-gray-600">Correct</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-red-600">${this.wrongAnswers}</div>
                            <div class="text-sm text-gray-600">Wrong</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-purple-600">${this.maxStreak}</div>
                            <div class="text-sm text-gray-600">Best Streak</div>
                        </div>
                    </div>
                    <button onclick="location.reload()" 
                            class="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all">
                        Play Again
                    </button>
                </div>
            </div>
        `;
        
        document.getElementById('inputSection').style.display = 'none';
    }
}

// Initialize game when page loads
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new MathLogicGame();
});

// Global function for button click
function checkAnswer() {
    game.checkAnswer();
}

// Global functions for level grid
function showLevelGrid() {
    game.showLevelGrid();
}

function hideLevelGrid() {
    game.hideLevelGrid();
}

function showHint() {
    game.showHint();
}
