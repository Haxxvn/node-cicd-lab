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

const { getGrade } = require('./app');

// Grade A
test('Marks 85 should return A', () => {
    assert.strictEqual(getGrade(85), 'A');
});

// Grade B
test('Marks 75 should return B', () => {
    assert.strictEqual(getGrade(75), 'B');
});

// Grade C
test('Marks 65 should return C', () => {
    assert.strictEqual(getGrade(65), 'C');
});

// Grade D
test('Marks 55 should return D', () => {
    assert.strictEqual(getGrade(55), 'D');
});

// Grade F
test('Marks 40 should return F', () => {
    assert.strictEqual(getGrade(40), 'F');
});

// Boundary Test 1
test('Marks 80 should return A', () => {
    assert.strictEqual(getGrade(80), 'A');
});

// Boundary Test 2
test('Marks 79 should return B', () => {
    assert.strictEqual(getGrade(79), 'B');
});
