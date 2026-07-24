class Person {
  #email;
  #id;

  constructor(name, email, id) {
    this.name = name;
    this.email = email;
    this.id = id;
  }

  set email(value) {
    if (value.includes("@")) {
      this.#email = value;
    } else {
      console.log("Invalid Email");
    }
  }

  get email() {
    return this.#email;
  }

  set id(value) {
    if (value > 0) {
      this.#id = value;
    } else {
      console.log("Invalid ID");
    }
  }

  get id() {
    return this.#id;
  }

  describeRole() {
    console.log(`${this.name} is a school member.`);
  }
}

class Principal extends Person {
  constructor(name, email, id) {
    super(name, email, id);
    this.members = [];
  }

  addMember(member) {
    this.members.push(member);
    console.log(`${member.name} added successfully.`);
  }

  removeMember(id) {
    this.members = this.members.filter(member => member.id !== id);
    console.log("Member Removed.");
  }

  listMembers() {
    console.log("School Members:");
    this.members.forEach(member => console.log(member.name));
  }

  describeRole() {
    console.log(`${this.name} is the Principal.`);
  }
}

class Teacher extends Person {
  constructor(name, email, id, subject) {
    super(name, email, id);
    this.subject = subject;
    this.students = [];
  }

  gradeStudent(studentName, grade) {
    this.students.push({
      studentName,
      grade
    });
  }

  listGrades() {
    console.log("Students Grades:");
    this.students.forEach(student => {
      console.log(`${student.studentName}: ${student.grade}`);
    });
  }

  describeRole() {
    console.log(`${this.name} teaches ${this.subject}.`);
  }
}

class Student extends Person {
  constructor(name, email, id) {
    super(name, email, id);
    this.subjects = [];
  }

  enroll(subject) {
    this.subjects.push(subject);
  }

  viewSubjects() {
    console.log(`${this.name}'s Subjects:`);
    this.subjects.forEach(subject => console.log(subject));
  }

  describeRole() {
    console.log(`${this.name} is a Student.`);
  }
}

const principal = new Principal(
  "Ahmed",
  "principal@gmail.com",
  1
);

const teacher = new Teacher(
  "Sara",
  "teacher@gmail.com",
  2,
  "JavaScript"
);

const student = new Student(
  "Ali",
  "student@gmail.com",
  3
);

principal.addMember(teacher);
principal.addMember(student);
principal.listMembers();

teacher.gradeStudent("Ali", 95);
teacher.listGrades();

student.enroll("JavaScript");
student.enroll("HTML");
student.viewSubjects();

const members = [principal, teacher, student];

members.forEach(member => {
  member.describeRole();
});