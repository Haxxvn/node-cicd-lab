const student = {
    id: 102,
    name: "HASSAN ALI",
    course: "Computer Science",
    semester: 6
};

// Function to return student information
function getStudentInfo(student) {
    return {
        id: student.id,
        name: student.name,
        course: student.course,
        semester: student.semester
    };
}

// Function to display student information
function displayStudent(student) {
    console.log("================================");
    console.log("     STUDENT MANAGEMENT SYSTEM");
    console.log("================================");

    const info = getStudentInfo(student);

    console.log("Student ID: " + info.id);
    console.log("Student Name: " + info.name);
    console.log("Course: " + info.course);
    console.log("Semester: " + info.semester);

    console.log("================================");
    console.log("Application executed successfully!");
}

// Run the application directly
if (require.main === module) {
    displayStudent(student);
}
function getGrade(marks) {
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    return "F";
}
// Export functions for testing
module.exports = {
    getStudentInfo,
    displayStudent,
    getGrade
};
