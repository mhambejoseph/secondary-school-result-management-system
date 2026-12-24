
document.addEventListener("DOMContentLoaded", function() {

    // LOGIN FUNCTION
    const loginForm = document.getElementById("loginForm");
    const loginPage = document.getElementById("loginPage");
    const dashboardPage = document.getElementById("dashboardPage");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (username === "admin" && password === "1234") {
            loginPage.style.display = "none";
            dashboardPage.style.display = "block";
        } else {
            alert("Incorrect username or password!");
        }
    });

    // DASHBOARD NAVIGATION
    const navigationButtons = document.querySelectorAll("[data-section]");
    const sections = document.querySelectorAll(".content-section");
    const pageTitle = document.getElementById("pageTitle");

    const headings = {
        overview: "Dashboard Overview",
        students: "Student Management",
        teachers: "Teacher Management",
        classes: "Class Management",
        subjects: "Subject Management",
        results: "Result Management",
        reports: "Student Report Cards"
    };

    navigationButtons.forEach(function(button) {
        button.addEventListener("click", function() {

            const sectionName = button.dataset.section;

            sections.forEach(function(section) {
                section.hidden = true;
            });

            document.getElementById(sectionName).hidden = false;

            document.querySelectorAll(".nav-link").forEach(function(link) {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                '.nav-link[data-section="' + sectionName + '"]'
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

            pageTitle.textContent = headings[sectionName];
        });
    });

    // LOGOUT FUNCTION
    document.getElementById("logoutButton").addEventListener("click", function() {
        dashboardPage.style.display = "none";
        loginPage.style.display = "flex";
        loginForm.reset();
    });

    // STUDENT DATABASE
    let students = JSON.parse(
        localStorage.getItem("schoolStudents") || "[]"
    );

    const studentForm = document.getElementById("studentForm");
    const studentTableBody = document.getElementById("studentTableBody");
    const emptyMessage = document.getElementById("emptyMessage");

    // DISPLAY STUDENTS
    function displayStudents() {

        studentTableBody.innerHTML = "";

        students.forEach(function(student, index) {

            const row = document.createElement("tr");

            
const values = [
    index + 1,
    student.admission,
    student.name,
    student.gender,
    student.dob,
    student.studentClass,
    student.resultPIN || "Not generated"
];


            values.forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.dataset.admission = student.admission;

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            studentTableBody.appendChild(row);
        });

        emptyMessage.style.display =
            students.length === 0 ? "block" : "none";

        document.getElementById("studentCount").textContent =
            students.length;
    }

    // REGISTER STUDENT
    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const student = {
            name: document.getElementById("studentName").value.trim(),
            admission: document.getElementById("admissionNumber").value.trim(),
            gender: document.getElementById("studentGender").value,
            dob: document.getElementById("studentDOB").value,
            studentClass: document.getElementById("studentClass").value,
            resultPIN: Math.floor(100000 + Math.random() * 900000).toString(),
        };

        const duplicate = students.some(function(existingStudent) {
            return existingStudent.admission.toLowerCase() ===
                   student.admission.toLowerCase();
        });

        if (duplicate) {
            alert("This admission number already exists!");
            return;
        }

        students.push(student);

        try {
            localStorage.setItem("schoolStudents", JSON.stringify(students));
        } catch (error) {
            students.pop();
            alert("Could not save student. Browser storage may be full.");
            return;
        }

        studentForm.reset();

        displayStudents();

        alert("Student registered successfully!");
    });

    // DELETE STUDENT
    studentTableBody.addEventListener("click", function(event) {

        if (event.target.classList.contains("delete-button")) {

            const admission = event.target.dataset.admission;

            if (confirm("Are you sure you want to delete this student?")) {

                const previousStudents = students;

                students = students.filter(function(student) {
                    return student.admission !== admission;
                });

                try {
                    localStorage.setItem(
                        "schoolStudents",
                        JSON.stringify(students)
                    );
                    displayStudents();
                } catch (error) {
                    students = previousStudents;
                    alert("Unable to update student records.");
                }
            }
        }
    });

    // LOAD SAVED STUDENTS
    displayStudents();


    // TEACHER DATABASE
    let teachers = JSON.parse(
        localStorage.getItem("schoolTeachers") || "[]"
    );

    const teacherForm = document.getElementById("teacherForm");
    const teacherTableBody = document.getElementById("teacherTableBody");
    const teacherEmptyMessage = document.getElementById("teacherEmptyMessage");

    // DISPLAY TEACHERS
    function displayTeachers() {

        teacherTableBody.innerHTML = "";

        teachers.forEach(function(teacher, index) {

            const row = document.createElement("tr");

            const values = [
                index + 1,
                teacher.staffID,
                teacher.name,
                teacher.gender,
                teacher.phone,
                teacher.subject
            ];

            values.forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.dataset.staffID = teacher.staffID;

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            teacherTableBody.appendChild(row);
        });

        teacherEmptyMessage.style.display =
            teachers.length === 0 ? "block" : "none";

        document.getElementById("teacherCount").textContent =
            teachers.length;
    }

    // REGISTER TEACHER
    teacherForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const teacher = {
            name: document.getElementById("teacherName").value.trim(),
            staffID: document.getElementById("staffID").value.trim(),
            gender: document.getElementById("teacherGender").value,
            phone: document.getElementById("teacherPhone").value.trim(),
            subject: document.getElementById("teacherSubject").value.trim()
        };

        const duplicate = teachers.some(function(existingTeacher) {
            return existingTeacher.staffID.toLowerCase() ===
                teacher.staffID.toLowerCase();
        });

        if (duplicate) {
            alert("This Staff ID already exists!");
            return;
        }

        teachers.push(teacher);

        try {
            localStorage.setItem(
                "schoolTeachers",
                JSON.stringify(teachers)
            );
        } catch (error) {
            teachers.pop();
            alert("Could not save teacher record.");
            return;
        }

        teacherForm.reset();
        displayTeachers();

        alert("Teacher registered successfully!");
    });

    // DELETE TEACHER
    teacherTableBody.addEventListener("click", function(event) {

        if (event.target.classList.contains("delete-button")) {

            const staffID = event.target.dataset.staffID;

            if (confirm("Are you sure you want to delete this teacher?")) {

                const previousTeachers = teachers;

                teachers = teachers.filter(function(teacher) {
                    return teacher.staffID !== staffID;
                });

                try {
                    localStorage.setItem(
                        "schoolTeachers",
                        JSON.stringify(teachers)
                    );

                    displayTeachers();

                } catch (error) {
                    teachers = previousTeachers;
                    alert("Unable to update teacher records.");
                }
            }
        }
    });

    // LOAD SAVED TEACHERS
    displayTeachers();


    // CLASS MANAGEMENT SYSTEM

    const schoolClasses = [
        "JSS 1",
        "JSS 2",
        "JSS 3",
        "SS 1",
        "SS 2",
        "SS 3"
    ];

    let classAssignments = JSON.parse(
        localStorage.getItem("schoolClassAssignments") || "{}"
    );

    const classAssignmentForm =
        document.getElementById("classAssignmentForm");

    const classSelect =
        document.getElementById("classSelect");

    const classTeacher =
        document.getElementById("classTeacher");

    const classTableBody =
        document.getElementById("classTableBody");

    // LOAD REGISTERED TEACHERS INTO SELECT MENU
    function loadClassTeachers() {

        classTeacher.innerHTML =
            '<option value="">Choose Teacher</option>';

        teachers.forEach(function(teacher) {

            const option = document.createElement("option");

            option.value = teacher.staffID;
            option.textContent =
                teacher.name + " (" + teacher.staffID + ")";

            classTeacher.appendChild(option);

        });
    }

    // DISPLAY ALL SCHOOL CLASSES
    function displayClasses() {

        classTableBody.innerHTML = "";

        schoolClasses.forEach(function(className, index) {

            const classStudents = students.filter(function(student) {
                return student.studentClass === className;
            });

            const assignedID = classAssignments[className] || "";

            const assignedTeacher = teachers.find(function(teacher) {
                return teacher.staffID === assignedID;
            });

            const row = document.createElement("tr");

            const values = [
                index + 1,
                className,
                classStudents.length,
                assignedTeacher ? assignedTeacher.name : "Not Assigned"
            ];

            values.forEach(function(value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            classTableBody.appendChild(row);

        });

        document.getElementById("totalClasses").textContent =
            schoolClasses.length;

        document.getElementById("classStudentTotal").textContent =
            students.length;

        document.getElementById("classTeacherTotal").textContent =
            teachers.length;
    }

    // ASSIGN CLASS TEACHER
    classAssignmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const selectedClass = classSelect.value;
        const selectedTeacher = classTeacher.value;

        const teacherExists = teachers.some(function(teacher) {
            return teacher.staffID === selectedTeacher;
        });

        if (!teacherExists) {
            alert("Please register a teacher before assigning one.");
            return;
        }

        const previousAssignments = { ...classAssignments };

        classAssignments[selectedClass] = selectedTeacher;

        try {

            localStorage.setItem(
                "schoolClassAssignments",
                JSON.stringify(classAssignments)
            );

            displayClasses();

            alert(
                "Class teacher assigned successfully to " +
                selectedClass + "!"
            );

            classAssignmentForm.reset();

        } catch (error) {

            classAssignments = previousAssignments;

            alert("Unable to save class assignment.");

        }

    });

    // INITIALIZE CLASS MANAGEMENT
    loadClassTeachers();
    displayClasses();


    // SUBJECT MANAGEMENT SYSTEM

    let subjects = JSON.parse(
        localStorage.getItem("schoolSubjects") || "[]"
    );

    const subjectForm = document.getElementById("subjectForm");

    const subjectName = document.getElementById("subjectName");
    const subjectClass = document.getElementById("subjectClass");
    const subjectTeacher = document.getElementById("subjectTeacher");

    const subjectTableBody =
        document.getElementById("subjectTableBody");

    const subjectEmptyMessage =
        document.getElementById("subjectEmptyMessage");

    // LOAD TEACHERS INTO SUBJECT TEACHER MENU
    function loadSubjectTeachers() {

        subjectTeacher.innerHTML =
            '<option value="">Choose Teacher</option>';

        teachers.forEach(function(teacher) {

            const option = document.createElement("option");

            option.value = teacher.staffID;

            option.textContent =
                teacher.name + " (" + teacher.staffID + ")";

            subjectTeacher.appendChild(option);

        });
    }

    // DISPLAY REGISTERED SUBJECTS
    function displaySubjects() {

        subjectTableBody.innerHTML = "";

        subjects.forEach(function(subject, index) {

            const teacher = teachers.find(function(item) {
                return item.staffID === subject.teacherID;
            });

            const row = document.createElement("tr");

            const values = [
                index + 1,
                subject.name,
                subject.className,
                teacher ? teacher.name : "Teacher not found"
            ];

            values.forEach(function(value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.dataset.subjectID = subject.id;

            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            subjectTableBody.appendChild(row);

        });

        subjectEmptyMessage.style.display =
            subjects.length === 0 ? "block" : "none";

        document.getElementById("subjectTotal").textContent =
            subjects.length;

        // UPDATE DASHBOARD SUBJECT COUNT IF AVAILABLE
        const dashboardSubjectCount =
            document.getElementById("subjectCount");

        if (dashboardSubjectCount) {
            dashboardSubjectCount.textContent = subjects.length;
        }
    }

    // ADD NEW SUBJECT
    subjectForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const newSubject = {
            id: Date.now().toString(),
            name: subjectName.value.trim(),
            className: subjectClass.value,
            teacherID: subjectTeacher.value
        };

        // PREVENT DUPLICATE SUBJECT IN SAME CLASS
        const duplicate = subjects.some(function(subject) {

            return subject.name.toLowerCase() ===
                newSubject.name.toLowerCase() &&
                subject.className === newSubject.className;

        });

        if (duplicate) {

            alert("This subject already exists in this class!");

            return;
        }

        // CHECK THAT TEACHER STILL EXISTS
        const teacherExists = teachers.some(function(teacher) {
            return teacher.staffID === newSubject.teacherID;
        });

        if (!teacherExists) {

            alert("Please select a registered teacher!");

            return;
        }

        subjects.push(newSubject);

        try {

            localStorage.setItem(
                "schoolSubjects",
                JSON.stringify(subjects)
            );

        } catch (error) {

            subjects.pop();

            alert("Unable to save subject.");

            return;
        }

        subjectForm.reset();

        displaySubjects();

        alert("Subject added successfully!");

    });

    // DELETE SUBJECT
    subjectTableBody.addEventListener("click", function(event) {

        if (event.target.classList.contains("delete-button")) {

            const subjectID = event.target.dataset.subjectID;

            if (confirm("Are you sure you want to delete this subject?")) {

                const previousSubjects = subjects;

                subjects = subjects.filter(function(subject) {

                    return subject.id !== subjectID;

                });

                try {

                    localStorage.setItem(
                        "schoolSubjects",
                        JSON.stringify(subjects)
                    );

                    displaySubjects();

                } catch (error) {

                    subjects = previousSubjects;

                    alert("Unable to delete subject.");

                }
            }
        }
    });

    // INITIALIZE SUBJECT MANAGEMENT
    loadSubjectTeachers();

    displaySubjects();


    // EXAMINATION RESULT MANAGEMENT

    let results = JSON.parse(
        localStorage.getItem("schoolResults") || "[]"
    );

    const resultForm = document.getElementById("resultForm");

    const resultClass = document.getElementById("resultClass");
    const resultStudent = document.getElementById("resultStudent");
    const resultSubject = document.getElementById("resultSubject");

    const resultTableBody =
        document.getElementById("resultTableBody");

    const resultEmptyMessage =
        document.getElementById("resultEmptyMessage");

    
   
    // AUTOMATIC GRADING AND REMARKS

    function calculateGrade(total) {

        if (total >= 70) return "A";
        if (total >= 60) return "B";
        if (total >= 50) return "C";
        if (total >= 45) return "D";
        if (total >= 40) return "E";

        return "F";
    }

    function calculateRemark(grade) {

        const remarks = {
            A: "Excellent",
            B: "Very Good",
            C: "Good",
            D: "Fair",
            E: "Pass",
            F: "Fail"
        };

        return remarks[grade] || "No Remark";
    }


    // LOAD STUDENTS AND SUBJECTS WHEN CLASS IS SELECTED
    function loadResultOptions() {

        const selectedClass = resultClass.value;

        resultStudent.innerHTML =
            '<option value="">Choose Student</option>';

        resultSubject.innerHTML =
            '<option value="">Choose Subject</option>';

        students
            .filter(function(student) {
                return student.studentClass === selectedClass;
            })
            .forEach(function(student) {

                const option = document.createElement("option");

                option.value = student.admission;

                option.textContent =
                    student.name + " (" + student.admission + ")";

                resultStudent.appendChild(option);
            });

        subjects
            .filter(function(subject) {
                return subject.className === selectedClass;
            })
            .forEach(function(subject) {

                const option = document.createElement("option");

                option.value = subject.id;
                option.textContent = subject.name;

                resultSubject.appendChild(option);
            });
    }

    resultClass.addEventListener("change", loadResultOptions);

    // DISPLAY SAVED RESULTS
    function displayResults() {

        resultTableBody.innerHTML = "";

        results.forEach(function(result, index) {

            const row = document.createElement("tr");

            const values = [
                index + 1,
                result.studentName,
                result.className,
                result.subjectName,
                result.ca,
                result.exam,
                result.total,
                result.grade,
                result.term
            ];

            values.forEach(function(value, valueIndex) {

                const cell = document.createElement("td");

                cell.textContent = value;

                if (valueIndex === 7) {
                    cell.className = "grade-" + value;
                }

                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.dataset.resultID = result.id;

            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            resultTableBody.appendChild(row);

        });

        resultEmptyMessage.style.display =
            results.length === 0 ? "block" : "none";
    }

    // SAVE EXAMINATION RESULT
    resultForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const session =
            document.getElementById("resultSession").value.trim();

        const term =
            document.getElementById("resultTerm").value;

        const className = resultClass.value;

        const admission = resultStudent.value;

        const subjectID = resultSubject.value;

        const ca = Number(
            document.getElementById("caScore").value
        );

        const exam = Number(
            document.getElementById("examScore").value
        );

        if (
            !session || !term || !className ||
            !admission || !subjectID
        ) {
            alert("Please complete all fields.");
            return;
        }

        if (
            !Number.isFinite(ca) ||
            !Number.isFinite(exam) ||
            ca < 0 || ca > 40 ||
            exam < 0 || exam > 60
        ) {
            alert("CA must be 0–40 and Exam must be 0–60.");
            return;
        }

        const student = students.find(function(item) {
            return item.admission === admission;
        });

        const subject = subjects.find(function(item) {
            return item.id === subjectID &&
                   item.className === className;
        });

        if (!student || !subject) {
            alert("Student or subject record not found.");
            return;
        }

        // PREVENT DUPLICATE RESULT
        const duplicate = results.some(function(result) {

            return result.session === session &&
                   result.term === term &&
                   result.admission === admission &&
                   result.subjectID === subjectID;

        });

        if (duplicate) {
            alert("A result already exists for this student and subject in this term.");
            return;
        }

        const total = ca + exam;

        const newResult = {
            id: Date.now().toString(),
            session: session,
            term: term,
            className: className,
            admission: admission,
            studentName: student.name,
            subjectID: subject.id,
            subjectName: subject.name,
            ca: ca,
            exam: exam,
            total: total,
            grade: calculateGrade(total)
        };

        results.push(newResult);

        try {

            localStorage.setItem(
                "schoolResults",
                JSON.stringify(results)
            );

        } catch (error) {

            results.pop();

            alert("Unable to save result. Browser storage may be full.");

            return;
        }

        resultForm.reset();

        resultStudent.innerHTML =
            '<option value="">Choose Student</option>';

        resultSubject.innerHTML =
            '<option value="">Choose Subject</option>';

        displayResults();

        alert(
            "Result saved successfully! Total: " +
            total + "/100. Grade: " +
            calculateGrade(total)
        );

    });

    // DELETE RESULT
    resultTableBody.addEventListener("click", function(event) {

        if (event.target.classList.contains("delete-button")) {

            const resultID = event.target.dataset.resultID;

            if (confirm("Are you sure you want to delete this result?")) {

                const previousResults = results;

                results = results.filter(function(result) {
                    return result.id !== resultID;
                });

                try {

                    localStorage.setItem(
                        "schoolResults",
                        JSON.stringify(results)
                    );

                    displayResults();

                } catch (error) {

                    results = previousResults;

                    alert("Unable to delete result.");
                }
            }
        }
    });

    // LOAD EXISTING RESULTS
    displayResults();



    
    // AUTOMATIC CLASS POSITION CALCULATION

    const calculateRankingButton =
        document.getElementById("calculateRanking");

    const rankingTableBody =
        document.getElementById("rankingTableBody");

    const rankingEmptyMessage =
        document.getElementById("rankingEmptyMessage");

    calculateRankingButton.addEventListener("click", function() {

        const session =
            document.getElementById("rankingSession").value.trim();

        const term =
            document.getElementById("rankingTerm").value;

        const className =
            document.getElementById("rankingClass").value;

        if (!session || !term || !className) {
            alert("Please select the session, term and class.");
            return;
        }

        // GET RESULTS FOR THE SELECTED CLASS
        const classResults = results.filter(function(result) {

            return result.session === session &&
                   result.term === term &&
                   result.className === className;

        });

        if (classResults.length === 0) {

            rankingTableBody.innerHTML = "";

            rankingEmptyMessage.textContent =
                "No results found for this class and term.";

            rankingEmptyMessage.style.display = "block";

            return;
        }

        // CALCULATE EACH STUDENT'S PERFORMANCE
        const performance = {};

        classResults.forEach(function(result) {

            const admission = result.admission;

            if (!performance[admission]) {

                performance[admission] = {
                    admission: admission,
                    name: result.studentName,
                    total: 0,
                    subjects: 0
                };

            }

            performance[admission].total += Number(result.total);

            performance[admission].subjects++;

        });

        // CALCULATE AVERAGE SCORES
        const rankings = Object.values(performance).map(function(student) {

            student.average =
                student.total / student.subjects;

            return student;

        });

        // SORT FROM HIGHEST TO LOWEST AVERAGE
        rankings.sort(function(a, b) {

            return b.average - a.average;

        });

        // GENERATE CLASS POSITIONS
        rankingTableBody.innerHTML = "";

        let previousAverage = null;
        let currentPosition = 0;

        rankings.forEach(function(student, index) {

            if (student.average !== previousAverage) {
                currentPosition = index + 1;
            }

            previousAverage = student.average;

            const grade = calculateGrade(student.average);

            const remark = calculateRemark(grade);

            const row = document.createElement("tr");

            const values = [
                currentPosition,
                student.admission,
                student.name,
                student.subjects,
                student.total,
                student.average.toFixed(2) + "%",
                remark
            ];

            values.forEach(function(value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            rankingTableBody.appendChild(row);

        });

        rankingEmptyMessage.style.display = "none";

        alert("Class positions calculated successfully!");

    });

    
    // INITIALIZE RANKING SECTION
    rankingTableBody.innerHTML = "";

    // STUDENT REPORT CARD SYSTEM

    const reportForm = document.getElementById("reportForm");
    const reportStudent = document.getElementById("reportStudent");
    const reportOutput = document.getElementById("reportOutput");
    const reportResultBody = document.getElementById("reportResultBody");

    // LOAD REGISTERED STUDENTS
    function loadReportStudents() {
        reportStudent.innerHTML =
            '<option value="">Choose Student</option>';

        students.forEach(function(student) {
            const option = document.createElement("option");
            option.value = student.admission;
            option.textContent =
                student.name + " (" + student.admission + ")";
            reportStudent.appendChild(option);
        });
    }

    // GENERATE REPORT CARD
    if (reportForm && reportStudent && reportOutput && reportResultBody) {

        reportForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const session =
                document.getElementById("reportSession").value.trim();

            const term =
                document.getElementById("reportTerm").value;

            const admission = reportStudent.value;

            const student = students.find(function(item) {
                return item.admission === admission;
            });

            if (!student) {
                alert("Please select a student.");
                return;
            }

            const studentResults = results.filter(function(result) {
                return result.admission === admission &&
                    result.session === session &&
                    result.term === term;
            });

            if (studentResults.length === 0) {
                alert("No results found for this student and term.");
                return;
            }

            reportResultBody.innerHTML = "";

            let totalScore = 0;

            studentResults.forEach(function(result) {
                totalScore += Number(result.total);

                const row = document.createElement("tr");

                const values = [
                    result.subjectName,
                    result.ca,
                    result.exam,
                    result.total,
                    result.grade,
                    calculateRemark(result.grade)
                ];

                values.forEach(function(value) {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

                reportResultBody.appendChild(row);
            });

            const average = totalScore / studentResults.length;

            // CALCULATE CLASS POSITION
            const classResults = results.filter(function(result) {
                return result.session === session &&
                    result.term === term &&
                    result.className === student.studentClass;
            });

            const studentTotals = {};

            classResults.forEach(function(result) {
                if (!studentTotals[result.admission]) {
                    studentTotals[result.admission] = {
                        total: 0,
                        count: 0
                    };
                }

                studentTotals[result.admission].total +=
                    Number(result.total);

                studentTotals[result.admission].count++;
            });

            const classRankings = Object.keys(studentTotals).map(
                function(studentAdmission) {
                    const record = studentTotals[studentAdmission];

                    return {
                        admission: studentAdmission,
                        average: record.total / record.count
                    };
                }
            );

            classRankings.sort(function(a, b) {
                return b.average - a.average;
            });

            let position = "Not available";
            let previousAverage = null;
            let currentPosition = 0;

            classRankings.forEach(function(item, index) {
                if (item.average !== previousAverage) {
                    currentPosition = index + 1;
                }

                previousAverage = item.average;

                if (item.admission === admission) {
                    position = currentPosition;
                }
            });

            function ordinal(number) {
                if (number === "Not available") return number;

                const remainder = number % 10;
                const lastTwo = number % 100;

                if (lastTwo >= 11 && lastTwo <= 13) {
                    return number + "th";
                }

                if (remainder === 1) return number + "st";
                if (remainder === 2) return number + "nd";
                if (remainder === 3) return number + "rd";

                return number + "th";
            }

            // DISPLAY STUDENT DETAILS
            const reportDetails = {
                reportName: student.name,
                reportAdmission: student.admission,
                reportClassDisplay: student.studentClass,
                reportGender: student.gender,
                reportSessionDisplay: "Academic Session: " + session,
                reportTermDisplay: "Term: " + term,
                reportSubjectCount: studentResults.length,
                reportTotal: totalScore + " / " +
                    (studentResults.length * 100),
                reportAverage: average.toFixed(2) + "%",
                reportPosition: ordinal(position)
            };

            Object.keys(reportDetails).forEach(function(id) {
                const element = document.getElementById(id);

                if (element) {
                    element.textContent = reportDetails[id];
                }
            });

            reportOutput.hidden = false;

            alert("Student report card generated successfully!");
        });

        loadReportStudents();
    }

    // PRINT REPORT CARD
    const printReportButton =
        document.getElementById("printReportButton");

    if (printReportButton) {
        printReportButton.addEventListener("click", function() {
            window.print();
        });
    }

    // END OF SCHOOL E-DOSSIER APPLICATION



    // STUDENT PORTAL NAVIGATION

    const openStudentPortal =
        document.getElementById("openStudentPortal");

    const studentPortal =
        document.getElementById("studentPortal");

    const backToLogin =
        document.getElementById("backToLogin");

    if (openStudentPortal) {
        openStudentPortal.addEventListener("click", function() {
            loginPage.style.display = "none";
            studentPortal.style.display = "flex";
        });
    }

    if (backToLogin) {
        backToLogin.addEventListener("click", function() {
            studentPortal.style.display = "none";
            loginPage.style.display = "flex";
        });
    }



    // STUDENT RESULT CHECKING SYSTEM

    const studentResultForm =
        document.getElementById("studentResultForm");

    const portalResult =
        document.getElementById("portalResult");

    const portalResultDetails =
        document.getElementById("portalResultDetails");

    if (studentResultForm) {

        studentResultForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const admission =
                document.getElementById("portalAdmission").value.trim();


const enteredPIN =
document.getElementById("portalPIN").value.trim();


            const session =
                document.getElementById("portalSession").value.trim();

            const term =
                document.getElementById("portalTerm").value;

            const student = students.find(function(item) {
                return item.admission.toLowerCase() ===
                    admission.toLowerCase();
            });

            if (!student) {
                alert("Admission number not found!");
                portalResult.hidden = true;
                return;
            }


if (student.resultPIN !== enteredPIN) {
    alert("Incorrect Result PIN!");
    portalResult.hidden = true;
    return;
}


            const studentResults = results.filter(function(result) {
                return result.admission.toLowerCase() ===
                    admission.toLowerCase() &&
                    result.session === session &&
                    result.term === term;
            });

            if (studentResults.length === 0) {
                alert("No result found for the selected session and term.");
                portalResult.hidden = true;
                return;
            }

            portalResultDetails.innerHTML = "";

            const heading = document.createElement("h3");
            heading.textContent = "Student: " + student.name;
            portalResultDetails.appendChild(heading);

            const details = document.createElement("p");
            details.textContent =
                "Admission Number: " + student.admission +
                " | Class: " + student.studentClass;

            portalResultDetails.appendChild(details);

            const table = document.createElement("table");
            table.border = "1";
            table.style.width = "100%";
            table.style.borderCollapse = "collapse";

            const headings = [
                "Subject", "CA", "Exam", "Total", "Grade", "Remark"
            ];

            const headerRow = document.createElement("tr");

            headings.forEach(function(item) {
                const th = document.createElement("th");
                th.textContent = item;
                th.style.padding = "8px";
                headerRow.appendChild(th);
            });

            table.appendChild(headerRow);

            let totalScore = 0;

            studentResults.forEach(function(result) {
                totalScore += Number(result.total);

                const row = document.createElement("tr");

                const values = [
                    result.subjectName,
                    result.ca,
                    result.exam,
                    result.total,
                    result.grade,
                    calculateRemark(result.grade)
                ];

                values.forEach(function(value) {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    cell.style.padding = "8px";
                    row.appendChild(cell);
                });

                table.appendChild(row);
            });

            portalResultDetails.appendChild(table);

            const average = totalScore / studentResults.length;

            const summary = document.createElement("p");
            summary.innerHTML =
                "<strong>Total Score:</strong> " +
                totalScore + " / " +
                (studentResults.length * 100) +
                "<br><strong>Average:</strong> " +
                average.toFixed(2) + "%";

            portalResultDetails.appendChild(summary);

            portalResult.hidden = false;
        });
    }




    // PRINT STUDENT RESULT ONLY

    const printStudentResult =
        document.getElementById("printStudentResult");

    if (printStudentResult) {
        printStudentResult.addEventListener("click", function() {

            if (portalResult.hidden) {
                alert("Please check your result first.");
                return;
            }

            window.print();
        });
    }



});
