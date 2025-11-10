alert('Script loaded');

function calculateGrade(score) {
    // Convert input to number and validate
    const numericalScore = Number(score);

    // Check if input is valid
    if (isNaN(numericalScore) || numericalScore < 0 || numericalScore > 100) {
        return 'Invalid Score';
    }

    // Calculate grade using if statements
    if (numericalScore >= 70) {
        return 'A';
    } else if (numericalScore >= 60) {
        return 'B';
    } else if (numericalScore >= 50) {
        return 'C';
    } else if (numericalScore >= 45) {
        return 'D';
    } else if (numericalScore >= 40) {
        return 'E';
    } else {
        return 'F';
    }
}

function determineStatus(percentage) {
    // Convert percentage string to number and remove % sign if present
    const grade = parseFloat(percentage.toString().replace('%', ''));

    if (isNaN(grade)) {
        return 'Invalid Grade';
    }

    if (grade >= 65) {
        return 'PROMOTED';
    } else if (grade >= 50) {
        return 'PROBATION';
    } else {
        return 'FAILED';
    }
}

// Add this function after calculateGrade()
function calculateCumulativeGrade() {
    const scoreInputs = document.querySelectorAll('input[id^="score_"]');
    let totalScore = 0;
    let validScores = 0;

    scoreInputs.forEach(input => {
        const score = Number(input.value);
        if (!isNaN(score) && score >= 0 && score <= 100) {
            totalScore += score;
            validScores++;
        }
    });

    // Calculate average if there are valid scores
    if (validScores > 0) {
        const average = (totalScore / validScores).toFixed(2);
        document.getElementById('cummulative_grade').value = `${average}%`;

        // Calculate and display status
        const status = determineStatus(average);
        document.getElementById('status').value = status;

        return average;
    } else {
        document.getElementById('cummulative_grade').value = 'No valid scores';
        document.getElementById('status').value = 'N/A';
        return 0;
    }
}

// Add event listeners to grade input fields
document.addEventListener('DOMContentLoaded', () => {
    const gradeInputs = document.querySelectorAll('input[id^="notes"]');

    gradeInputs.forEach(input => {
        input.addEventListener('blur', function () {
            const score = this.value;
            const grade = calculateGrade(score);

            // Update input value with the grade if valid score
            if (grade !== 'Invalid Score') {
                this.value = grade;
            }
        });
    });

    // Get all score input fields
    const scoreInputs = document.querySelectorAll('input[id^="score_"]');

    scoreInputs.forEach(input => {
        input.addEventListener('blur', function () {
            const score = this.value;
            const grade = calculateGrade(score);

            // Get the corresponding grade input
            const subjectId = this.id.replace('score_', '');
            const gradeInput = document.getElementById('grade_' + subjectId);

            // Update the grade input
            if (grade !== 'Invalid Score') {
                gradeInput.value = grade;
            } else {
                gradeInput.value = '';
            }
        });
    });
});