const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo } = require('./app');

const student = {
    id: 102,
    name: "Sara Khan",
    course: "Computer Science",
    semester: 6
};

// Test Case 1: Student ID
test('Student ID should be correct', () => {
    const result = getStudentInfo(student);
    assert.strictEqual(result.id, 102);
});

// Test Case 2: Student Name
test('Student name should be correct', () => {
    const result = getStudentInfo(student);
    assert.strictEqual(result.name, "Sara Khan");
});

// Test Case 3: Student Course
test('Student course should be correct', () => {
    const result = getStudentInfo(student);
    assert.strictEqual(result.course, "Computer Science");
});

// Test Case 4: Student Semester
test('Student semester should be correct', () => {
    const result = getStudentInfo(student);
    assert.strictEqual(result.semester, 6);
});
