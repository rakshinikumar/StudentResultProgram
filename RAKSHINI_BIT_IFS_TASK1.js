
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let name;
let marks = [];
let total = 0;

rl.question("Enter student name: ", function(studentName) {
    name = studentName;

    let i = 0;

    function getMarks() {
        if (i < 5) {
            rl.question("Enter subject " + (i + 1) + " mark: ", function(mark) {

                marks.push(Number(mark));

                i++;
                getMarks();
            });
        }
        else {
           
            for (let j = 0; j < 5; j++) {
                total = total + marks[j];
            }

            
            let percentage = total / 5;

            let grade;

            if (percentage >= 90) {
                grade = "A";
            }
            else if (percentage >= 80) {
                grade = "B";
            }
            else if (percentage >= 70) {
                grade = "C";
            }
            else if (percentage >= 60) {
                grade = "D";
            }
            else if (percentage >= 50) {
                grade = "E";
            }
            else {
                grade = "F";
            }

            let isPass = true;

            for (let j = 0; j < 5; j++) {
                if (marks[j] < 35) {
                    isPass = false;
                    break;
                }
            }

            console.log("FINAL STUDENT RESULT");
            console.log("Student Name:", name);
            console.log("Subject Marks:", marks);
            console.log("Total Marks:", total, "/500");
            console.log("Percentage:", percentage + "%");
            console.log("Grade:", grade);

            if (isPass) {
                console.log("Result: PASS");
            }
            else {
                console.log("Result: FAIL");
            }

            rl.close();
        }
    }

    getMarks();
});
