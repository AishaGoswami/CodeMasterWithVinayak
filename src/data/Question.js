const quizData = {
    "c": [
    {
        question: "1.How many number of pointer (*) does C have against a pointer variable declaration?",
        options: ["7", "127", "250", "No limits"],
        answer: "No limits" 
    },
      {
        question: "2.Which of the following is a keyword in C?",
        options: ["var", "define", "return", "include"],
        answer: "return" 
    },
      {
        question: "3.Who is known as the father of C language?",
        options: ["Dennis Ritchie", "Ken Thompson", "Bjarne Stroustrup", "James Gosling"], 
        answer: "Dennis Ritchie" 
    },
      {
        question: "4.Which data structure is used to handle recursion in C?",
        options: ["Stack", "Queue", "Deque", "Tree"], 
        answer: "Stack" 
    },
      {
        question: "5.Which of the following are correct file opening modes in C",
        options: ["r", "rb", "w", "All of the above"],
        answer: "All of the above" 
    },
      {
        question: "6.Which of the following are not standard header files in C?",
        options: ["Stdio.h", "Stdlib.h", "Conio.h", "None of the above"],
        answer: "None of the above" 
    },
      {
        question: "7.Which of the following is not a storage class specifier in C?",
        options: ["volatile", "extern", "typedef", "static"],
         answer: "volatile" 
    },
      {
        question: "9.Which of the following is not true about structs in C?",
        options: ["No data hiding", "Functions are allowed inside structs", "Constructors are not allowed inside structs", "Can't have static members in the struct body"],
         answer: "Functions are allowed inside structs" 
    },  
      {
        question: "10.Which of the following is the proper syntax for declaring macros in C?",
        options: ["#define long long||", "#define|| long long", "#define||", "#define long long"],
         answer: "#define|| long long" 
    },  
      {
        question: "11.How are String represented in memory in C?",
        options: ["An array of character", "The object of some class", "Some as other primitive data types", "Linkedlists of character"], 
         answer: "An array of character" 
    },  
      {
        question: "12.How is an array initialized in C language??",
        options: ["inta ={1,2,3};", "int a={1,2,3}", "int a[]=new int[3]", "int a(3)=[1,2,3];"], 
         answer: "inta ={1,2,3};" 
    },  
      {
        question: "13.How to declare a double-pointer in C?",
        options: ["int*val", "int**val", "int&val", "int*&val"],
         answer: "int**val" 
    },  
      {
        question: "14.How to find the length of an array in C?",
        options: ["sizeof(a)", "sizeof(a[0])", "sizeof(a)/sizeofa[0]", "sizeof(a)*sizeof(a[0])"],
         answer: "sizeof(a)/sizeofa[0]" 
    },  
      {
        question: "15.In which of the following languages is function overloading not possible?",
        options: ["c", "c++", "java", "python"], 
         answer: "c" 
    },  
      {
        question: "16.In which of the following languages is function overloading not possible?",
        options: ["Pointer to a file object", "Pointer to an integer", "An integer", "a integer"],  
         answer: "Pointer to a file object" 
    },  
      {
        question: "17.What is the size of the int data type (in bytes) in C?",
        options: ["4", "8", "2", "1"],
         answer: "4" 
    },  
      {
        question: "18.Which of the following is not a valid C variable name?",
        options: ["int number", "float rate", "int variable_count", "int$main"], 
         answer: "int$main" 
    },  
      {
        question: "19. Which of the following is true for variable names in C?",
        options: ["They can contain alphanumeric characters as well as special characters", "It is not an error to declare a variable to be one of the keywords(like goto, static)", "Variable names cannot start with a digit", "Variable can be of any length"],
         answer: "Variable names cannot start with a digit" 
    },  
      {
        question: "20.Which is valid C expression?",
        options: ["int my_num = 100,000;", "int my_num = 100000;", "int my num = 1000;", "int $my_num = 10000;"],
         answer: "int my_num = 100000;" 
    },  
 ],
  "cpp": [
  {
        question: "Who invented C++?",
        options: ["Dennis Ritchie", "Ken Thompson", "Brian Kernighan", "Bjarne Stroustrup"],
         answer: "Bjarne Stroustrup" 
    },
     {
        question: "What is C++?",
        options: ["C++ is an object oriented programming language", " C++ is a procedural programming language", "C++ supports both procedural and object oriented programming language", "C++ is a functional programming language"],
         answer: "C++ supports both procedural and object oriented programming language" 
    }, 
     {
        question: "Which of the following is the correct syntax of including a user defined header files in C++?",
        options: ["#include [userdefined]", "#include “userdefined”", "#include <userdefined.h>", "#include <userdefined>"], 
         answer: "#include “userdefined" 
    }, 
     {
        question: "Which of the following is used for comments in C++?",
        options: ["/* comment */", "// comment */", "// comment", " both // comment or /* comment */"],
         answer: "both // comment or /* comment */" 
    }, 
     {
        question: "both // comment or /* comment */?",
        options: ["hg", "cpp", "h", "hf"],
      answer: "h" 
    }, 
     {
        question: "Which of the following is not a type of Constructor in C++?",
        options: ["Default constructor", "Parameterized constructor", "Copy constructor", "Friend constructor"],
         answer: "Friend constructor" 
    }, 
     {
        question: "Which of the following is a correct identifier in C++?",
        options: ["VAR_1234", "$var_name", "7VARNAME", " 7var_name"],
         answer: "VAR_1234" 
    }, 
     {
        question: "Which of the following approach is used by C++?",
        options: ["Left-right", "Right-left", "Bottom-up", "Top-down"],
         answer: "Bottom-up" 
    }, 
     {
        question: "What is virtual inheritance in C++?",
        options: ["C++ technique to enhance multiple inheritance", "C++ technique to ensure that a private member of the base class can be accessed somehow", "C++ technique to avoid multiple inheritances of classes", "C++ technique to avoid multiple copies of the base class into children/derived class"], 
         answer: "C++ technique to avoid multiple copies of the base class into children/derived class" 
    }, 
     {
        question: "Which of the following is correct about this pointer in C++?",
        options: ["this pointer is passed as a hidden argument in all static variables of a class", "this pointer is passed as a hidden argument in all the functions of a class", "this pointer is passed as a hidden argument in all non-static functions of a class", "this pointer is passed as a hidden argument in all static functions of a class"],
         answer: "this pointer is passed as a hidden argument in all non-static functions of a class" 
    }, 
    {
        question: "Which of the following type is provided by C++ but not C?",
        options: [" double", "float", " int", "bool"], 
         answer: "bool" 
    },
    {
        question: "By default, all the files in C++ are opened in _________ mode?",
        options: ["Binary", "VTC", "Text", "ISCII"],
         answer: "Text" 
    }, 
    {
        question: "Which of the following correctly declares an array in C++?",
        options: [" array{10};", "array array[10];", "int array;", "int array[10];"], 
         answer: "int array;" 
    }, 
    {
        question: "What is the size of wchar_t in C++?",
        options: ["Based on the number of bits in the system", "2 or 4", "4", "2"],
         answer: "Based on the number of bits in the system" 
    }, 
    {
        question: " What is the use of the indentation in c++?",
        options: [" r distinguishes between comments and inner data", "distinguishes between comments and outer data", "distinguishes between comments and code", " r distinguishes between comments and outer data"],
         answer: "distinguishes between comments and code" 
    }, 
    {
        question: "Which is more effective while calling the C++ functions?",
        options: ["call by object", "call by pointer", "call by value", "call by reference"],
         answer: "call by reference" 
    }, 
    {
        question: "Which keyword is used to define the macros in c++?",
        options: ["#macro", "#define", "macro", "define"],
         answer: "#define" 
    }, 
    {
        question: "The C++ code which causes abnormal termination/behaviour of a program should be written under _________ block?",
        options: ["catch", " throw", "try", "finally"],
         answer: "try" 
    }, 
    {
        question: "What is Inheritance in C++?",
        options: ["Deriving new classes from existing classes", "Overloading of classes", "Classes with same namesDeriving new classes from existing classes", "Wrapping of data into a single class"],
         answer: "Deriving new classes from existing classes" 
    }, 
    {
        question: "Which of the following symbol is used to declare the preprocessor directives in C++?",
        options: ["$", "^", "#", "*"],
         answer: "#" 
    }, 
  ],
    "java": [
      {
        question: "Who invented Java Programming?",
        options: ["Guido van Rossum", "James Gosling", "Dennis Ritchie", "Bjarne Stroustrup"],
         answer: "James Gosling" 
    },
      {
        question: "Which statement is true about Java?",
        options: ["Java is a sequence-dependent programming language", "Java is a code dependent programming language", "Java is a platform-dependent programming language", "Java is a platform-independent programming language"],
         answer: "Java is a platform-independent programming language" 
    }, 
      {
        question: "Which component is used to compile, debug and execute the java programs?",
        options: ["JRE", "JIT", "JDK", " JVM"],
         answer: "JDK" 
    }, 
      {
        question: "Which one of the following is not a Java feature?",
        options: ["Object-oriented", "Use of pointers", "Portable", "Dynamic and Extensible"],
         answer: "Use of pointers" 
    }, 
      {
        question: "Which of these cannot be used for a variable name in Java?",
        options: ["identifier & keyword", "identifier", "keyword", "none of the mentioned"],
         answer: "keyword" 
    }, 
      {
        question: "What is the extension of java code files?",
        options: [".js", ".txt", ".class", ".java"],
         answer: ".java" 
    }, 
      {
        question: "Which of the following is a type of polymorphism in Java Programming?",
        options: ["Multiple polymorphism", "Compile time polymorphism", "Multilevel polymorphism", "Execution time polymorphism"], 
         answer: "Compile time polymorphism" 
    }, 
      {
        question: "Which environment variable is used to set the java path?",
        options: ["MAVEN_Path", "JavaPATH", "JAVA", "JAVA_HOME"], 
         answer: "JAVA_HOME" 
    }, 
      {
        question: "Which one of the following is not an access modifier?",
        options: [" Protected", "Void", "Public", "Private"],
         answer: "Void" 
    }, 
      {
        question: "Which class provides system independent server side implementation?",
        options: [" Server", "ServerReader", "Socket", "ServerSocket"],
         answer: "ServerSocket" 
    }, 
      {
        question: "Which of the following is not an OOPS concept in Java?",
        options: ["Polymorphism", "Inheritance", "Compilation", "Encapsulation"],
         answer: "Compilation" 
    }, 
      {
        question: "What is not the use of “this” keyword in Java?",
        options: ["Referring to the instance variable when a local variable has the same name", "Passing itself to the method of the same class", "Passing itself to another method", "Calling another constructor in constructor chaining"], 
         answer: "Passing itself to the method of the same class" 
    }, 
      {
        question: "Which of the following is a type of polymorphism in Java Programming?",
        options: ["Multiple polymorphism", "Compile time polymorphism", "Multilevel polymorphism", "Execution time polymorphism"], 
         answer: "Compile time polymorphism" 
    }, 
      {
        question: "What is Truncation in Java?",
        options: ["Floating-point value assigned to a Floating type", "Floating-point value assigned to an integer type", "Integer value assigned to floating type", "Integer value assigned to floating type"],
         answer: "Floating-point value assigned to an integer type" 
    }, 
      {
        question: "What is the extension of compiled java classes?",
        options: [".txt", ".js", ".class", ".java"], 
         answer: ".class" 
    }, 
      {
        question: "Which exception is thrown when java is out of memory?",
        options: ["MemoryError", "OutOfMemoryError", "MemoryOutOfBoundsException", "MemoryFullException"],
         answer: "OutOfMemoryError" 
    }, 
      {
        question: "Which of these are selection statements in Java?",
        options: ["break", "continue", "for()", "if()"],
         answer: "if()" 
    }, 
      {
        question: "Which of the following is a superclass of every class in Java?",
        options: ["ArrayList", "Abstract class", "Object class", "String"],
         answer: "Object class" 
    }, 
      {
        question: "Which of the below is not a Java Profiler?",
        options: ["JProfiler", "Eclipse Profiler", "JVM", "JConsole"],
         answer: "JVM" 
    }, 
      {
        question: "Which of these packages contains the exception Stack Overflow in Java?",
        options: [" java.io", "java.system", "java.lang", "java.util"],
         answer: "java.lang" 
    }, 
],
    "python": [
         {
        question: "Who developed Python Programming Language?",
        options: ["Wick van Rossum", "Rasmus Lerdorf", "Guido van Rossum", "Niene Stom"],
         answer: "Guido van Rossum" 
    }, 
       {
        question: "Which type of Programming does Python support?",
        options: ["object-oriented programming", "structured programming", "functional programming", " all of the mentioned"],
         answer: "all of the mentioned" 
    }, 
       {
        question: "Is Python case sensitive when dealing with identifiers?",
        options: ["no", "yes", "machine dependent", "none of the mentioned"],
         answer: "yes" 
    }, 
       {
        question: "Which of the following is the correct extension of the Python file?",
        options: [".python", ".pl", ".py", ".p"],
         answer: ".py" 
    }, 
       {
        question: "Is Python code compiled or interpreted?",
        options: ["Python code is both compiled and interpreted", "Python code is neither compiled nor interpreted", "Python code is only compiled", "Python code is only interpreted"], 
         answer: "Python code is both compiled and interpreted" 
    }, 
       {
        question: "Which of the following is used to define a block of code in Python language?",
        options: ["Indentation", "Key", "Brackets", "All of the mentioned"], 
         answer: "Indentation" 
    }, 
       {
        question: "Which keyword is used for function in Python language?",
        options: [" Function", "def", "Fun", "Define"],
         answer: "def" 
    }, 
       {
        question: "What does pip stand for python?",
        options: ["Pip Installs Python", "Pip Installs Packages", "Preferred Installer Program", "All of the mentioned"], 
         answer: "Preferred Installer Program" 
    }, 
       {
        question: "Which of the following is the truncation division operator in Python?",
        options: ["|", "//", "/", "%"],
         answer: "//" 
    }, 
       {
        question: "Which of the following functions is a built-in function in python?",
        options: ["factorial()", "print()", "seed()", "sqrt()"], 
         answer: "print()" 
    }, 
       {
        question: "Which of the following is the use of id() function in python?",
        options: ["Every object doesn’t have a unique id", "Id returns the identity of the object", "All of the mentioned", "None of the mentioned"],
         answer: "Id returns the identity of the object" 
    }, 
       {
        question: "Which of the following is not a core data type in Python programming?",
        options: ["Tuples", "Lists", "Class", "Dictionary"],
         answer: "Class" 
    }, 
       {
        question: "Which of these is the definition for packages in Python?",
        options: ["A set of main modules", "A folder of python modules", "A number of files containing Python definitions and statements", "A set of programs making use of Python modules"],
         answer: "A folder of python modules" 
    }, 
       {
        question: "Which one of the following is not a keyword in Python language?",
        options: ["pass", "eval", "assert", "nonlocal"], 
         answer: "eval" 
    }, 
       {
        question: "Which module in the python standard library parses options received from the command line?",
        options: ["getarg", "getopt", "main", "OS"],
         answer: "getopt" 
    }, 
       {
        question: "What arithmetic operators cannot be used with strings in Python?",
        options: ["*", "-", "+", "All of the mentioned"],
         answer: "-" 
    }, 
       {
        question: "Which of the following statements is used to create an empty set in Python?",
        options: ["()", "{}", "[]", "set()"], 
         answer: "set()" 
    }, 
       {
        question: "To add a new element to a list we use which Python command?",
        options: ["list1.addEnd(5)", "list1.addLast(5)", "list1.append(5)", "list1.append(5)list1.add(5)"],
         answer: "list1.append(5)list1.add(5)" 
    }, 
       {
        question: "Which one of the following is the use of function in python?",
        options: ["Functions don’t provide better modularity for your application", "you can’t also create your own functions", "Functions are reusable pieces of programs", " All of the mentioned"], 
         answer: "Functions are reusable pieces of programs" 
    }, 
       {
        question: "What is the maximum possible length of an identifier in Python?",
        options: ["79 characters", "31 characters", "63 characters", "none of the mentioned"], 
         answer: "none of the mentioned" 
    }, 
  ],
};

export default quizData;