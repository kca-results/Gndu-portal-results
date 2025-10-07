document.getElementById('resultForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // 1. Get the current values from the form fields
    const examValue = document.getElementById('exam').value.trim();
    const courseValue = document.getElementById('course').value.trim();
    const rollNumber = document.getElementById('rollNumberInput').value.trim();

    // 2. DEFINE THE CORRECT REQUIRED VALUES
    const requiredExam = "May, 2025";
    const requiredCourse = "Bachelor of Computer Applications Semester-II";

    // 3. Conditional Check: Do the selections match the required results?
    if (examValue === requiredExam && courseValue === requiredCourse) {
        
        // Check if the roll number is in the defined range (240011203 to 240011213)
        const rollNumInt = parseInt(rollNumber);
        
        if (rollNumInt >= 240011101 && rollNumInt <= 24110018326) {
            
            // SUCCESS: Construct filename (e.g., 240011203.html) and redirect
            const resultFileName = `${rollNumber}.html`; 
            window.location.href = resultFileName;
            
        } else {
            // Roll number is NOT in the range
            alert("No result found.\n\nPlease enter a correct details.");
        }

    } else {
        // Exam or Course selection is wrong
        alert(`No result found.\n\nPlease select the correct details please.`);
    }
});
