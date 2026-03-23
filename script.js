let currentCourse = "";
let topicList = [];
let currentTopicIndex = 0;
window.onload = function () {

    document.getElementById("platform").style.display = "none";
    document.getElementById("loginPage").style.display = "block";

};

function login() {
    let name = document.getElementById("name").value;
    let year = document.getElementById("year").value;
    let branch = document.getElementById("branch").value;

    if (name === "" || year === "" || branch === "") {
        document.getElementById("loginError").innerText = "Fill all fields!";
        return;
    }

    fetch("http://localhost:3000/addStudent", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, year, branch })
    })
        .then(res => res.text())
        .then(data => {

            // ✅ Show success message
            document.getElementById("loginSuccess").innerText = "Login Successful ✅";

            // Optional delay before entering platform
            setTimeout(() => {
                localStorage.setItem("studentName", name);
                showPlatform();
            }, 1000);
        })
        .catch(err => {
            document.getElementById("loginError").innerText = "Server Error!";
            console.error(err);
        });
}

function showPlatform() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("platform").style.display = "block";

    let name = localStorage.getItem("studentName");
    document.getElementById("welcomeMsg").innerText =
        "Hello " + name + ", start your learning journey!";
    showDashboard();
}

function logout() {
    localStorage.clear();
    location.reload();
}

function showSection(sectionId) {

    let sections = document.querySelectorAll(".content-section");

    sections.forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";

    // 👉 ADD THIS PART
    if (sectionId === "adminDoubts") {
        loadDoubts();
    }

    if (sectionId === "interview") {
        loadInterviewQuestions();
    }
}
function runCode() {
    let code = document.getElementById("codeArea").value;
    document.getElementById("output").innerText =
        "Output Simulation:\n" + code;
}
function runStepAnimation() {

    let box = document.getElementById("stepAnimation");
    box.innerHTML = "";

    let steps = [];

    /* ---------- C INTRO ---------- */

    if (topicList[currentTopicIndex] === "c_intro") {
        steps = [
            "Step 1: Program starts",
            "Step 2: main() function executes",
            "Step 3: printf statement runs",
            "Output → Hello C"
        ];
    }

    /* ---------- VARIABLES ---------- */

    else if (topicList[currentTopicIndex] === "c_variables") {
        steps = [
            "Step 1: int a = 10",
            "Step 2: variable a stored in memory",
            "Step 3: printf reads variable",
            "Output → 10"
        ];
    }

    /* ---------- DATA TYPES ---------- */

    else if (topicList[currentTopicIndex] === "c_datatypes") {
        steps = [
            "Step 1: float x = 5.5",
            "Step 2: memory allocated for float",
            "Step 3: printf prints value",
            "Output → 5.5"
        ];
    }

    /* ---------- OPERATORS ---------- */

    else if (topicList[currentTopicIndex] === "c_operators") {
        steps = [
            "Step 1: a = 10 , b = 5",
            "Step 2: operator + executes",
            "Step 3: 10 + 5 = 15",
            "Output → Sum = 15"
        ];
    }

    /* ---------- IF ---------- */

    else if (topicList[currentTopicIndex] === "c_if") {
        steps = [
            "Step 1: n = 10",
            "Step 2: check condition n > 0",
            "Step 3: condition TRUE",
            "Step 4: printf executes",
            "Output → Positive number"
        ];
    }

    /* ---------- LOOPS ---------- */

    else if (topicList[currentTopicIndex] === "c_loops") {
        steps = [
            "Step 1: i = 1",
            "Step 2: print 1",
            "Step 3: i = 2",
            "Step 4: print 2",
            "Step 5: continues until 5",
            "Output → 1 2 3 4 5"
        ];
    }

    /* ---------- ARRAYS ---------- */

    else if (topicList[currentTopicIndex] === "c_arrays") {
        steps = [
            "Step 1: array created",
            "Step 2: values stored {1,2,3}",
            "Step 3: array elements accessed",
            "Output → 1 2 3"
        ];
    }

    /* ---------- FUNCTIONS ---------- */

    else if (topicList[currentTopicIndex] === "c_functions") {
        steps = [
            "Step 1: main() runs",
            "Step 2: greet() function called",
            "Step 3: printf inside greet() runs",
            "Output → Hello"
        ];
    }

    /* ---------- POINTERS ---------- */

    else if (topicList[currentTopicIndex] === "c_pointers") {
        steps = [
            "Step 1: a = 10",
            "Step 2: pointer p stores address of a",
            "Step 3: *p accesses value",
            "Output → 10"
        ];
    }

    /* ---------- STRUCTURES ---------- */

    else if (topicList[currentTopicIndex] === "c_structures") {
        steps = [
            "Step 1: structure Student created",
            "Step 2: values assigned",
            "Step 3: s.id = 1 , s.name = Rahul",
            "Output → 1 Rahul"
        ];
    }

    /* ---------- Animation ---------- */

    let i = 0;

    function showStep() {

        if (i < steps.length) {

            let div = document.createElement("div");
            div.className = "step";
            div.innerText = steps[i];

            box.appendChild(div);

            i++;

            setTimeout(showStep, 900);

        }

    }

    showStep();

}
const interviewQuestions = [
    { question: "What is a pointer in C?", answer: "A pointer is a variable that stores the memory address of another variable." },
    { question: "Difference between malloc() and calloc()?", answer: "malloc() allocates memory without initializing, calloc() allocates and initializes memory to zero." },
    { question: "What is recursion?", answer: "Recursion is a function calling itself directly or indirectly until a base condition is met." },
    { question: "Explain stack and heap memory.", answer: "Stack stores local variables and function calls; heap is for dynamic memory allocation." },
    { question: "What is the difference between C and C++?", answer: "C is procedural, C++ supports object-oriented programming." },
    { question: "What is a linked list?", answer: "A linked list is a data structure with nodes pointing to the next node." },
    { question: "Explain time complexity.", answer: "Time complexity measures how the execution time of an algorithm grows with input size." },
    { question: "Difference between struct and union in C.", answer: "Struct allocates memory for all members; union shares memory for all members." },
    { question: "What is a function pointer?", answer: "A pointer that points to a function’s address and can call the function." },
    { question: "Explain array vs pointer.", answer: "Array is a fixed-size block of memory; pointer stores an address and can point to arrays or variables." },
    // Continue adding until you reach 50 questions
];

// Populate questions list
function loadInterviewQuestions() {
    const container = document.getElementById('interview-questions');
    container.innerHTML = ''; // Clear any existing content
    interviewQuestions.forEach((q, idx) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>Q${idx + 1}:</strong> ${q.question}<br><em>Answer:</em> ${q.answer}`;
        container.appendChild(li);
    });
}

// Call this when the interview section is shown
function showSection(sectionId) {

    let sections = document.querySelectorAll(".content-section");

    sections.forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";

    if (sectionId === "doubts") {
        loadStudentDoubts();   // ✅ ADD THIS
    }

}
function goBack() {
    showSection(currentCourse);
}
function openTopic(topic) {

    showSection('topicPage')
    // Topic order for navigation
    topicList = [
        "c_intro", "c_variables", "c_datatypes", "c_operators", "c_if",
        "c_loops", "c_arrays", "c_functions", "c_pointers", "c_structures",
        "py_intro", "py_variables", "py_datatypes", "py_operators", "py_if",
        "py_loops", "py_lists", "py_dictionaries", "py_functions", "py_oop",
        "ds_intro", "ds_arrays", "ds_linkedlist", "ds_stack", "ds_queue",
        "ds_tree", "ds_bst", "ds_heap", "ds_graph", "ds_hashtable",
        "algo_intro", "algo_linear", "algo_binary", "algo_bubble", "algo_selection",
        "algo_insertion", "algo_merge", "algo_quick", "algo_greedy", "algo_dp"
    ];

    currentTopicIndex = topicList.indexOf(topic);

    // ⭐ ADDED COURSE DETECTION
    if (topic.startsWith("c_")) currentCourse = "cCourse";
    else if (topic.startsWith("py_")) currentCourse = "pythonCourse";
    else if (topic.startsWith("ds_")) currentCourse = "dsCourse";
    else if (topic.startsWith("algo_")) currentCourse = "algoCourse";

    let topics = {

        /* ---------------- C PROGRAMMING ---------------- */

        c_intro: {
            title: "Introduction to C",
            content: "C is a powerful programming language developed by Dennis Ritchie. It is widely used for system programming and embedded systems.",
            video: "https://www.youtube.com/embed/KJgsSFOSQv0",
            quiz: "C language was developed by Dennis Ritchie.",
            code: "#include<stdio.h>\nint main(){\nprintf(\"Hello C\");\n}"
        },

        c_variables: {
            title: "Variables in C",
            content: "Variables store data values. Example: int a = 10;",
            video: "https://www.youtube.com/embed/Bz4MxDeEM6k",
            quiz: "Variables store data values.",
            code: "#include<stdio.h>\nint main(){\nint a=10;\nprintf(\"%d\",a);\n}"
        },

        c_datatypes: {
            title: "Data Types in C",
            content: "C has int, float, char, double etc.",
            video: "https://www.youtube.com/embed/Bz4MxDeEM6k",
            quiz: "int is a data type in C.",
            code: "#include<stdio.h>\nint main(){\nfloat x=5.5;\nprintf(\"%f\",x);\n}"
        },
        c_operators: {
            title: "Operators in C",
            content: "Operators are symbols used to perform operations on variables and values. Examples include arithmetic (+, -, *, /), relational (>, <), and logical (&&, ||).",
            video: "https://www.youtube.com/embed/2NWeYb7Qh3I",
            quiz: "The + symbol is an arithmetic operator.",
            code: "#include<stdio.h>\nint main(){\nint a=10,b=5;\nprintf(\"Sum=%d\",a+b);\nreturn 0;\n}"
        },
        c_if: {
            title: "If Statements in C",
            content: "If statements are used to make decisions in a program. The code inside the if block runs only when the condition is true.",
            video: "https://www.youtube.com/embed/ARd2B2N6F6E",
            quiz: "If statement is used for decision making.",
            code: "#include<stdio.h>\nint main(){\nint n=10;\nif(n>0){\nprintf(\"Positive number\");\n}\nreturn 0;\n}"
        },

        c_loops: {
            title: "Loops in C",
            content: "Loops repeat instructions. Types: for, while, do-while.",
            video: "https://www.youtube.com/embed/1FZ3zF1Q3qU",
            quiz: "Loops repeat instructions.",
            code: "#include<stdio.h>\nint main(){\nfor(int i=1;i<=5;i++){\nprintf(\"%d \",i);\n}\n}"
        },

        c_functions: {
            title: "Functions in C",
            content: "Functions divide programs into reusable blocks.",
            video: "https://www.youtube.com/embed/vl794HKeXug",
            quiz: "Functions help reuse code.",
            code: "#include<stdio.h>\nvoid greet(){printf(\"Hello\");}\nint main(){greet();}"
        },

        c_arrays: {
            title: "Arrays in C",
            content: "Arrays store multiple values of same type.",
            video: "https://www.youtube.com/embed/85I2X9m3Oa0",
            quiz: "Arrays store multiple elements.",
            code: "#include<stdio.h>\nint main(){int a[3]={1,2,3};}"
        },

        c_pointers: {
            title: "Pointers in C",
            content: "Pointers store memory addresses.",
            video: "https://www.youtube.com/embed/zuegQmMdy8M",
            quiz: "Pointers store memory addresses.",
            code: "#include<stdio.h>\nint main(){int a=10; int *p=&a;}"
        },
        c_structures: {
            title: "Structures in C",
            content: "Structures allow grouping of different data types into a single unit. They are useful for storing records.",
            video: "https://www.youtube.com/embed/zg9ih6SVACc",
            quiz: "Structures group different data types.",
            code: "#include<stdio.h>\nstruct Student{\nint id;\nchar name[20];\n};\nint main(){\nstruct Student s={1,\"Rahul\"};\nprintf(\"%d %s\",s.id,s.name);\nreturn 0;\n}"
        },

        /* ---------------- PYTHON ---------------- */

        py_intro: {
            title: "Introduction to Python",
            content: "Python is a high level interpreted programming language used in AI, web development and automation.",
            video: "https://www.youtube.com/embed/rfscVS0vtbw",
            quiz: "Python is an interpreted language.",
            code: "print('Hello Python')"
        },

        py_variables: {
            title: "Python Variables",
            content: "Variables store values. Example: x = 10",
            video: "https://www.youtube.com/embed/GydEcjJYNAE",
            quiz: "Python variables do not require data type declaration.",
            code: "x=10\nprint(x)"
        },
        py_datatypes: {
            title: "Data Types in Python",
            content: "Python has different data types such as int, float, string, list, tuple and dictionary.",
            video: "https://www.youtube.com/embed/khKv-8q7YmY",
            quiz: "int, float and string are Python data types.",
            code: "a = 10\nb = 5.5\nc = 'Python'\nprint(a,b,c)"
        },
        py_operators: {
            title: "Operators in Python",
            content: "Operators perform operations on variables and values. Examples include arithmetic (+,-,*,/), comparison (>,<) and logical operators.",
            video: "https://www.youtube.com/embed/v5MR5JnKcZI",
            quiz: "+ is an arithmetic operator in Python.",
            code: "a = 10\nb = 5\nprint(a + b)"
        },
        py_if: {
            title: "If Statements in Python",
            content: "If statements are used for decision making in Python. The code executes only when the condition is true.",
            video: "https://www.youtube.com/embed/DZwmZ8Usvnk",
            quiz: "If statement is used for decision making.",
            code: "x = 10\nif x > 5:\n print('Greater than 5')"
        },

        py_loops: {
            title: "Python Loops",
            content: "Python supports for loop and while loop.",
            video: "https://www.youtube.com/embed/6iF8Xb7Z3wQ",
            quiz: "Python has for loop.",
            code: "for i in range(5):\n print(i)"
        },

        py_lists: {
            title: "Lists in Python",
            content: "Lists store multiple items.",
            video: "https://www.youtube.com/embed/W8KRzm-HUcc",
            quiz: "Lists are ordered collections.",
            code: "a=[1,2,3]\nprint(a)"
        },
        py_dictionaries: {
            title: "Dictionaries in Python",
            content: "Dictionaries store data in key-value pairs. They are unordered and changeable.",
            video: "https://www.youtube.com/embed/daefaLgNkw0",
            quiz: "Dictionary stores data as key-value pairs.",
            code: "student = {'name':'Rahul','age':20}\nprint(student['name'])"
        },


        py_functions: {
            title: "Functions in Python",
            content: "Functions are defined using def keyword.",
            video: "https://www.youtube.com/embed/NSbOtYzIQI0",
            quiz: "Functions use def keyword.",
            code: "def greet():\n print('Hello')"
        },
        py_oop: {
            title: "Object Oriented Programming in Python",
            content: "OOP is a programming paradigm based on objects and classes. Python supports concepts like class, object, inheritance and polymorphism.",
            video: "https://www.youtube.com/embed/JeznW_7DlB0",
            quiz: "Classes are used in Object Oriented Programming.",
            code: "class Student:\n def __init__(self,name):\n  self.name=name\ns=Student('Rahul')\nprint(s.name)"
        },

        /* ---------------- DATA STRUCTURES ---------------- */

        ds_intro: {
            title: "Introduction to Data Structures",
            content: "A data structure is a way of organizing and storing data efficiently so that it can be accessed and modified easily.",
            video: "https://www.youtube.com/embed/bum_19loj9A",
            quiz: "Data structures organize and store data efficiently.",
            code: "// Basic concept of data structure"
        },

        ds_arrays: {
            title: "Arrays",
            content: "Array stores elements in contiguous memory locations. Each element is accessed using an index.",
            video: "https://www.youtube.com/embed/55l-aZ7_F24",
            quiz: "Array elements are stored in contiguous memory.",
            code: "int arr[5]={1,2,3,4,5};"
        },

        ds_linkedlist: {
            title: "Linked List",
            content: "A linked list is a linear data structure where each element points to the next element using pointers.",
            video: "https://www.youtube.com/embed/N6dOwBde7-M",
            quiz: "Linked list uses pointers to connect nodes.",
            code: "struct node{\n int data;\n struct node* next;\n};"
        },

        ds_stack: {
            title: "Stack",
            content: "Stack is a linear data structure that follows the LIFO (Last In First Out) principle.",
            video: "https://www.youtube.com/embed/F1F2imiOJfk",
            quiz: "Stack follows LIFO principle.",
            code: "push(), pop()"
        },

        ds_queue: {
            title: "Queue",
            content: "Queue is a linear data structure that follows FIFO (First In First Out) principle.",
            video: "https://www.youtube.com/embed/XuCbpw6Bj1U",
            quiz: "Queue follows FIFO principle.",
            code: "enqueue(), dequeue()"
        },

        ds_tree: {
            title: "Trees",
            content: "Tree is a hierarchical data structure consisting of nodes connected by edges. The top node is called root.",
            video: "https://www.youtube.com/embed/oSWTXtMglKE",
            quiz: "Tree has a root node.",
            code: "struct node{\n int data;\n struct node *left,*right;\n};"
        },

        ds_bst: {
            title: "Binary Search Tree",
            content: "Binary Search Tree is a tree where left child is smaller and right child is greater than the parent node.",
            video: "https://www.youtube.com/embed/pYT9F8_LFTM",
            quiz: "BST stores smaller elements on the left side.",
            code: "if(value < root->data)\n root->left = insert(root->left,value);"
        },

        ds_heap: {
            title: "Heap",
            content: "Heap is a complete binary tree used mainly in priority queues. It can be min heap or max heap.",
            video: "https://www.youtube.com/embed/HqPJF2L5h9U",
            quiz: "Heap is a complete binary tree.",
            code: "Heap insertion and deletion operations"
        },

        ds_graph: {
            title: "Graph",
            content: "Graph is a data structure consisting of vertices (nodes) and edges connecting them.",
            video: "https://www.youtube.com/embed/gXgEDyodOJU",
            quiz: "Graphs contain vertices and edges.",
            code: "Graph representation using adjacency matrix"
        },

        ds_hashtable: {
            title: "Hash Table",
            content: "Hash table stores key-value pairs and uses a hash function to compute the index for storing data.",
            video: "https://www.youtube.com/embed/shs0KM3wKv8",
            quiz: "Hash tables use hash functions.",
            code: "hashIndex = key % tableSize;"
        },
        /* ---------------- ALGORITHMS ---------------- */

        algo_intro: {
            title: "Algorithm Basics",
            content: "An algorithm is a step-by-step procedure used to solve a problem or perform a task in programming.",
            video: "https://www.youtube.com/embed/8hly31xKli0",
            quiz: "An algorithm is a step-by-step procedure to solve a problem.",
            code: "// Example Algorithm\n1. Start\n2. Input data\n3. Process\n4. Output result\n5. End"
        },

        algo_linear: {
            title: "Linear Search",
            content: "Linear search checks each element of the array sequentially until the target element is found.",
            video: "https://www.youtube.com/embed/C46QfTjVCNU",
            quiz: "Linear search checks elements sequentially.",
            code: "for(i=0;i<n;i++){\n if(arr[i]==key)\n  return i;\n}"
        },

        algo_binary: {
            title: "Binary Search",
            content: "Binary search works only on sorted arrays and repeatedly divides the search space into half.",
            video: "https://www.youtube.com/embed/P3YID7liBug",
            quiz: "Binary search requires a sorted array.",
            code: "mid=(low+high)/2;"
        },

        algo_bubble: {
            title: "Bubble Sort",
            content: "Bubble sort repeatedly compares and swaps adjacent elements if they are in the wrong order.",
            video: "https://www.youtube.com/embed/xli_FI7CuzA",
            quiz: "Bubble sort compares adjacent elements.",
            code: "for(i=0;i<n-1;i++){\n for(j=0;j<n-i-1;j++){\n  if(arr[j]>arr[j+1]) swap();\n }\n}"
        },

        algo_selection: {
            title: "Selection Sort",
            content: "Selection sort repeatedly finds the minimum element from the unsorted part and places it at the beginning.",
            video: "https://www.youtube.com/embed/g-PGLbMth_g",
            quiz: "Selection sort selects the minimum element each iteration.",
            code: "for(i=0;i<n;i++){\n min=i;\n for(j=i+1;j<n;j++)\n  if(arr[j]<arr[min]) min=j;\n}"
        },

        algo_insertion: {
            title: "Insertion Sort",
            content: "Insertion sort builds the sorted array one element at a time by inserting elements into their correct position.",
            video: "https://www.youtube.com/embed/JU767SDMDvA",
            quiz: "Insertion sort inserts elements into correct position.",
            code: "for(i=1;i<n;i++){\n key=arr[i];\n j=i-1;\n}"
        },

        algo_merge: {
            title: "Merge Sort",
            content: "Merge sort uses the divide and conquer strategy to divide the array into halves and merge them after sorting.",
            video: "https://www.youtube.com/embed/4VqmGXwpLqc",
            quiz: "Merge sort uses divide and conquer.",
            code: "merge(left,right)"
        },

        algo_quick: {
            title: "Quick Sort",
            content: "Quick sort selects a pivot element and partitions the array around the pivot.",
            video: "https://www.youtube.com/embed/7h1s2SojIRw",
            quiz: "Quick sort uses a pivot element.",
            code: "partition()"
        },

        algo_greedy: {
            title: "Greedy Algorithms",
            content: "Greedy algorithms solve problems by making the locally optimal choice at each step.",
            video: "https://www.youtube.com/embed/HzeK7g8cD0Y",
            quiz: "Greedy algorithms make locally optimal choices.",
            code: "// Example: Activity Selection Problem"
        },

        algo_dp: {
            title: "Dynamic Programming",
            content: "Dynamic programming solves complex problems by breaking them into smaller subproblems and storing results.",
            video: "https://www.youtube.com/embed/oBt53YbR9Kk",
            quiz: "Dynamic programming stores results of subproblems.",
            code: "// Example: Fibonacci using DP\nfib[n]=fib[n-1]+fib[n-2];"
        }

    }

    let t = topics[topic]

    let totalTopics = 10;
    let topicNumber = 0;

    if (topic.includes("intro")) topicNumber = 1;
    else if (topic.includes("variables") || topic.includes("linear")) topicNumber = 2;
    else if (topic.includes("datatypes") || topic.includes("binary")) topicNumber = 3;
    else if (topic.includes("operators") || topic.includes("bubble")) topicNumber = 4;
    else if (topic.includes("if") || topic.includes("selection")) topicNumber = 5;
    else if (topic.includes("loops") || topic.includes("insertion")) topicNumber = 6;
    else if (topic.includes("arrays") || topic.includes("merge")) topicNumber = 7;
    else if (topic.includes("functions") || topic.includes("quick")) topicNumber = 8;
    else if (topic.includes("pointers") || topic.includes("greedy")) topicNumber = 9;
    else topicNumber = 10;

    let progress = (topicNumber / totalTopics) * 100;

    document.getElementById("progressFill").style.width = progress + "%";

    document.getElementById("topicTitle").innerText = t.title
    document.getElementById("topicContent").innerText = t.content
    document.getElementById("topicVideo").src = t.video
    document.getElementById("quizQuestion").innerText = t.quiz
    document.getElementById("codeEditor").value = t.code

}
function answerQuiz(ans) {

    if (ans == true)
        document.getElementById("quizResult").innerText = "Correct!"
    else
        document.getElementById("quizResult").innerText = "Wrong answer."

}
function nextTopic() {

    if (currentTopicIndex < topicList.length - 1) {
        currentTopicIndex++;
        openTopic(topicList[currentTopicIndex]);
    }

}

function prevTopic() {

    if (currentTopicIndex > 0) {
        currentTopicIndex--;
        openTopic(topicList[currentTopicIndex]);
    }

}
function showDashboard() {

    showSection("dashboard");

    let name = localStorage.getItem("studentName");

    document.getElementById("dashboardName").innerText =
        "Welcome " + name;

    let completedTopics =
        JSON.parse(localStorage.getItem("completedTopics")) || [];

    let totalTopics = 40; // total topics in your platform

    let completedCount = completedTopics.length;

    let progress = (completedCount / totalTopics) * 100;

    document.getElementById("completedCount").innerText =
        completedCount + " / " + totalTopics;

    document.getElementById("dashboardProgress").style.width =
        progress + "%";

    document.getElementById("progressText").innerText =
        Math.floor(progress) + "% Completed";

}
function submitDoubt() {

    let doubt = document.getElementById("doubtText").value;
    let name = localStorage.getItem("studentName");

    if (doubt === "") {
        document.getElementById("doubtMsg").innerText = "Please enter your doubt!";
        return;
    }

    fetch("http://localhost:3000/addDoubt", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, doubt })
    })
        .then(res => res.text())
        .then(data => {
            document.getElementById("doubtMsg").innerText = "Doubt submitted successfully ✅";
            document.getElementById("doubtText").value = "";
        })
        .catch(err => {
            document.getElementById("doubtMsg").innerText = "Error submitting doubt";
            console.log(err);
        });

}
app.get("/getDoubts", (req, res) => {

    const sql = "SELECT * FROM doubts";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Error fetching doubts");
        } else {
            res.json(result);
        }

    });

});
app.delete("/deleteDoubt/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM doubts WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Delete failed");
        } else {
            res.send("Deleted");
        }

    });

});
function sendReply(id) {

    let reply = document.getElementById("reply_" + id).value;

    fetch("http://localhost:3000/replyDoubt", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ id, reply })
    })
        .then(res => res.text())
        .then(data => {
            alert("Reply sent ✅");
            loadDoubts();
        });

}
function loadStudentDoubts() {

    let name = localStorage.getItem("studentName");

    fetch(`http://localhost:3000/getDoubts/${name}`)
        .then(res => res.json())
        .then(data => {

            let container = document.getElementById("studentDoubts");
            container.innerHTML = "";

            data.forEach(d => {

                container.innerHTML += `
                <div style="margin-bottom:15px;">
                    <b>Q:</b> ${d.doubt} <br>
                    <b>Reply:</b> ${d.reply ? d.reply : "Waiting for reply..."} 
                    <hr>
                </div>
                `;
            });

        });

}
function loadDoubts() {

    fetch("http://localhost:3000/getAllDoubts")
        .then(res => res.json())
        .then(data => {

            let container = document.getElementById("doubtList");
            container.innerHTML = "";

            data.forEach(d => {

                container.innerHTML += `
                <div style="margin-bottom:20px; background:#111; padding:10px;">
                    <b>Name:</b> ${d.name} <br>
                    <b>Doubt:</b> ${d.doubt} <br>

                    <textarea id="reply_${d.id}" placeholder="Type reply..."></textarea>
                    <br><br>

                    <button onclick="sendReply(${d.id})">Send Reply</button>

                    <hr>
                </div>
                `;
            });

        })
        .catch(err => console.log(err));
}