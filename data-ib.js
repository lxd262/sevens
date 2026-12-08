/* IB Computer Science SL: prompts by unit.
   Answer format: "<tier>[+] Display|alias|alias~note"
   tier 1 Common (10) · 2 Solid (30) · 3 Sharp (60) · 4 Rare (85) · 5 The 7 (100, exactly one per prompt)
   "+" marks an answer beyond SL. x: [...] lists tempting wrong answers with a one-line reason.
   exact: true keeps symbols when matching (operators, code). See README.md. */
(function (root) {
  root.SEVENS_COURSES = (root.SEVENS_COURSES || []).concat([{
    id: 'ib',
    title: 'IB Computer Science SL',
    unitWord: 'unit',
    beyond: 'Beyond SL',
    intro: 'Pick the unit your teacher names. Codes such as B2.4.1 match the syllabus and the textbook.',
    groups: [
      {
        title: 'Theme B · Computational thinking and problem-solving',
        units: [
          {
            id: 'ib-b1', code: 'B1.1', title: 'Computational thinking',
            covers: 'Problem specification, the four concepts, flowcharts and tracing',
            prompts: [
              { c: 'B1.1.2', q: 'State one of the four computational thinking concepts.', a: [
                '1 Decomposition|decompose|breaking down',
                '1 Abstraction|abstract',
                '3 Pattern recognition|patterns|pattern matching|recognising patterns|recognizing patterns',
                '5 Algorithmic design|algorithm design|algorithms|algorithmic thinking|algorithm~The step-by-step plan. It is the concept people name last.'] },
              { c: 'B1.1.1', q: 'State one thing a problem specification should include.', a: [
                '1 Constraints and limitations|constraints|limitations|limits',
                '1 Objectives and goals|objectives|goals|aims',
                '2 Problem statement|statement of the problem|the problem',
                '3 Input specifications|inputs|input',
                '3 Output specifications|outputs|output',
                '4 Stakeholders|stakeholder|users|clients',
                '5 Evaluation criteria|success criteria|criteria|measurable criteria|evaluation~The last step: how you will judge whether the solution works.'] },
              { c: 'B1.1.4', q: 'State one standard flowchart symbol.', a: [
                '1 Decision|diamond|decision box',
                '1 Process|rectangle|process box|action',
                '2 Terminator|start|end|start/end|oval|terminal|stop|start and end',
                '3 Input/output|input|output|parallelogram|io|input output',
                '4 Flowline|arrow|flow line|arrows|line',
                '5 Connector|circle|connector symbol~Continues a flow somewhere else on the page.'] },
              { c: 'B1.1.3', q: 'State one of the three basic control structures in an algorithm.', a: [
                '1 Sequence|sequencing|sequential',
                '3 Selection|decision|branching|if|conditional|if statement',
                '5 Iteration|repetition|loop|looping|loops|repeat~Repeating steps: a counted or a conditional loop.'] },
              { c: 'B1.1.1', q: 'Identify one stakeholder in a school’s online homework system.', a: [
                '1 Students|student|pupils|learners',
                '1 Teachers|teacher|faculty',
                '3 Parents|parent|guardians|families|family',
                '4 School administrators|administrators|admin|principal|administration|head of school|deans',
                '4 Developers|developer|programmers|software company|vendor|the company',
                '5 IT support staff|it staff|it|technicians|network administrator|it department|tech support|it support~They keep it running, so they have requirements too.'] },
              { c: 'B1.1.1', q: 'Identify one constraint that could limit a software project.', a: [
                '1 Time|deadline|deadlines|schedule|time limit',
                '1 Budget|cost|money|funding|costs',
                '3 Hardware|devices|technology|equipment|available hardware|memory|storage',
                '4 Legal requirements|legal|privacy laws|laws|regulations|privacy|data protection',
                '4 Skills of the team|skills|expertise|experience|team size|knowledge|staff',
                '5 Compatibility|existing systems|compatibility with existing systems|legacy systems|platform|operating system~The new system has to work with what the client already uses.'] },
              { c: 'B1.1.4', q: 'State one thing you record in a trace table.', a: [
                '1 Variable values|variables|values|variable|value of each variable',
                '2 Output|printed output|outputs|what is printed',
                '3 Condition results|condition|decision|decisions|conditions|true or false|comparison',
                '5 Line or step number|line number|step|step number|iteration|line|pass~Numbering each row shows exactly when a value changed.'] },
              { c: 'B1.1.4', q: 'State one way to check that an algorithm is correct before you code it.', a: [
                '1 Trace table|trace|tracing|trace it|hand trace',
                '2 Test data|test cases|testing|test values|sample inputs|examples|try examples',
                '3 Dry run|desk check|walk through|walkthrough|desk checking|step through it by hand',
                '5 Boundary values|edge cases|boundary cases|extreme values|boundary|edge case|boundary testing~Try the smallest, the largest and the just-out-of-range inputs.'] }
            ]
          },
          {
            id: 'ib-b2-java', code: 'B2.1 · B2.3', title: 'Java fundamentals',
            covers: 'Types, operators, strings, selection, loops, methods, debugging',
            prompts: [
              { c: 'B2.1.1', q: 'State one primitive data type in Java.', a: [
                '1 int|integer', '1 double', '1 boolean|bool', '2 char|character', '3 long', '3 float', '4 byte',
                '5 short~16 bits: −32,768 to 32,767.'],
                x: ['String~String is a class, not a primitive type.'] },
              { c: 'B2.1.1', exact: true, q: 'State one Java operator that gives a boolean result.', a: [
                '1 ==|equal to|double equals|is equal to',
                '1 <|less than',
                '1 >|greater than',
                '2 &&|and|logical and',
                { t: 2, d: '||', al: ['or', 'logical or'] },
                '3 !=|not equal|not equal to|not equals',
                '3 <=|less than or equal|less than or equal to',
                '3 >=|greater than or equal|greater than or equal to',
                '4 instanceof',
                { t: 5, d: '!', al: ['not', 'logical not'], n: 'Logical NOT flips true and false.' }],
                x: ['=~A single = assigns. It does not compare.', 'equals|.equals|.equals()|equals()~equals is a method, not an operator.'] },
              { c: 'B2.1.1', exact: true, q: 'State one compound assignment operator in Java.', a: [
                '1 +=|plus equals', '2 -=|minus equals', '3 *=|times equals', '4 /=|divide equals',
                '5 %=|mod equals|remainder equals~x %= 3 stores the remainder of x ÷ 3 back in x.'],
                x: ['=~= is plain assignment. A compound operator combines it with arithmetic.', '++|--~That is an increment or decrement operator.'] },
              { c: 'B2.3.3', q: 'State one kind of loop in Java.', a: [
                '1 for|for loop|counted loop',
                '1 while|while loop|conditional loop',
                '3 for-each|enhanced for|for each|foreach|enhanced for loop',
                '5 do-while|do while|do|do while loop~Checks the condition after the body, so it always runs at least once.'] },
              { c: 'B2.3.2', q: 'State one Java keyword used in selection.', a: [
                '1 if', '1 else', '4 switch', '4 case', '4 break',
                '5 default~The branch a switch takes when no case matches.'],
                x: ['else if|elseif~else if is two keywords: else, then if.'] },
              { c: 'B2.3.4', q: 'State one part of a method header in Java.', a: [
                '1 Return type|return',
                '1 Method name|name|identifier',
                '2 Parameter list|parameters|parameter|params|arguments',
                '3 Access modifier|public|private|visibility|modifier|visibility modifier',
                '4 static',
                '5 throws clause|throws|exception list~Declares the checked exceptions a method can pass to its caller.'] },
              { c: 'B2.1.2', q: 'State one method of the String class.', a: [
                '1 length', '1 substring', '1 equals', '2 charAt|char at', '2 indexOf|index of',
                '3 toUpperCase|to upper case|uppercase', '3 toLowerCase|to lower case|lowercase', '3 contains',
                '4 compareTo|compare to', '4 replace', '4 trim', '4 isEmpty|is empty',
                '4 equalsIgnoreCase|equals ignore case', '4 startsWith|starts with', '4 split',
                '5 concat|concatenate~Joins two strings, like +. It is named in the syllabus.'] },
              { c: 'B2.1.4', q: 'State one debugging technique.', a: [
                '1 Trace table|tracing|trace|trace tables|hand tracing',
                '1 Print statements|print|println|printing|print statement|system.out.println',
                '2 Breakpoint|breakpoints|breakpoint debugging',
                '3 Stepping|step through|step over|step into|single stepping|step-by-step execution|step by step',
                '5 Variable inspection|watch|inspect variables|watch variables|variables panel|watching variables~Reading live values in the debugger while the program is paused.'] }
            ]
          },
          {
            id: 'ib-b2-data', code: 'B2.2', title: 'Data structures',
            covers: 'Arrays, ArrayList, stacks and queues',
            prompts: [
              { c: 'B2.2', q: 'State one linear data structure.', a: [
                '1 Array|arrays|1d array',
                '1 ArrayList|list|array list|dynamic array',
                '2 Stack', '2 Queue',
                '3+ Linked list|linkedlist~HL: nodes joined by references.',
                '4+ Deque|double-ended queue|arraydeque',
                '5 Circular queue|circular array queue|ring buffer~A queue whose front and rear wrap around a fixed array.'],
                x: ['Tree|binary tree~A tree is not linear: it branches.', 'Graph~A graph is not linear.'] },
              { c: 'B2.2.3', q: 'State one stack operation.', a: [
                '1 push', '1 pop', '2 peek|top', '4 isFull|is full|full', '4 size',
                '5 isEmpty|is empty|empty~Check it before a pop to avoid underflow.'] },
              { c: 'B2.2.4', q: 'State one queue operation.', a: [
                '1 enqueue|add|offer|en-queue',
                '1 dequeue|remove|poll|de-queue',
                '3 isEmpty|is empty|empty',
                '4 isFull|is full|full', '4 size',
                '5 front|peek|head~Look at the next item without removing it.'] },
              { c: 'B2.2.3', q: 'Identify one use of a stack in computing.', a: [
                '1 Undo|undo redo|ctrl z|undo button',
                '1 Back button|browser history|back|browser back button|history',
                '3 Call stack|method calls|function calls|recursion|method call stack',
                '3 Bracket matching|balanced brackets|valid parentheses|matching brackets|parentheses|brackets',
                '4 Expression evaluation|postfix|evaluating expressions|reverse polish',
                '4 Reversing|reverse a string|reversing data|reverse|reversing a word',
                '5 Backtracking|maze solving|depth-first search|dfs|maze~Push each choice. Pop to go back when you reach a dead end.'] },
              { c: 'B2.2.2', q: 'State one method of ArrayList.', a: [
                '1 add', '1 get', '1 size', '2 remove', '3 set', '3 contains',
                '4 indexOf|index of', '4 isEmpty|is empty',
                '5 clear~Removes every element in one call.'],
                x: ['length~Arrays use length. An ArrayList uses size().'] },
              { c: 'B2.2', q: 'State one error condition that can occur with a data structure.', a: [
                '1 Index out of bounds|arrayindexoutofboundsexception|out of bounds|indexoutofboundsexception|array index out of bounds|out of range|index out of range',
                '2 Overflow|stack overflow|queue overflow|full|stackoverflow',
                '3 NullPointerException|null pointer|null|npe|null reference',
                '4 EmptyStackException|empty stack',
                '5 Underflow|stack underflow|queue underflow|pop from empty|empty~Removing from an empty stack or queue.'] },
              { c: 'B2.2.4', q: 'State one variable used to implement a stack or queue in an array.', a: [
                '1 top|top index',
                '2 front|head',
                '2 rear|back|tail|end',
                '5 size|count|number of items|length~Tracking the count is what tells a full circular queue from an empty one.'] },
              { c: 'B2.2.2', q: 'State one array algorithm that needs only a single loop.', a: [
                '1 Sum|total|add up|adding',
                '1 Maximum|max|largest|highest|find max|biggest',
                '1 Minimum|min|smallest|lowest|find min',
                '2 Average|mean',
                '3 Count|counting|count occurrences|frequency',
                '3 Linear search|search|find|sequential search',
                '4 Reverse|reversing', '4 Copy|copying', '4 Binary search|binary',
                '5 Shift|shifting|shift left|shift right|insert|delete|remove~Moving every element one place costs O(n).'],
                x: ['Bubble sort|selection sort|sort|sorting~These sorts need nested loops.'] }
            ]
          },
          {
            id: 'ib-b2-algo', code: 'B2.4', title: 'Algorithms and Big O',
            covers: 'Big O, linear and binary search, bubble and selection sort',
            prompts: [
              { c: 'B2.4.1', exact: true, q: 'State one Big O time complexity.', a: [
                '1 O(n)|linear|n|o n|on',
                '1 O(n^2)|quadratic|n^2|n squared|o(n²)|o(n*n)|n2|on2|o(n2)|o(n squared)|n²',
                '2 O(1)|constant|1|o 1|o1',
                '2 O(log n)|logarithmic|log n|logn|o log n',
                '3 O(n log n)|linearithmic|n log n|nlogn|log linear',
                '4+ O(n!)|factorial|n!',
                '5 O(2^n)|exponential|2^n|o(2ⁿ)|2ⁿ|2 to the n~Doubles with every extra item. The slowest class on the SL list.'] },
              { c: 'B2.4.2', q: 'State one searching or sorting algorithm.', a: [
                '1 Linear search|linear|sequential search|sequential',
                '1 Binary search|binary',
                '2 Bubble sort|bubble',
                '3+ Insertion sort|insertion',
                '3+ Merge sort|merge|mergesort',
                '3+ Quicksort|quick sort|quick',
                '5 Selection sort|selection~Find the smallest remaining item and swap it into place.'] },
              { c: 'B2.4.2', q: 'State one variable used in an iterative binary search.', a: [
                '1 low|left|lo|start|first|min|lower|low index',
                '1 high|right|hi|end|last|max|upper|high index',
                '2 mid|middle|midpoint|mid index',
                '4 array|arr|the array|list|data|nums',
                '5 target|key|search value|value|item|search key|x~What you compare with the middle element each time round.'] },
              { c: 'B2.4.1', q: 'State one case considered when analysing an algorithm.', a: [
                '1 Worst case|worst',
                '2 Best case|best',
                '5 Average case|average|expected case~The typical input. It is harder to work out than the two extremes.'] },
              { c: 'B2.4.1', q: 'Identify one operation that takes O(1) time.', a: [
                '1 Array access by index|array access|index|indexing|arr[i]|accessing an array element|array lookup|get element by index|access',
                '1 push|stack push',
                '2 pop|stack pop',
                '3 peek|top',
                '3 ArrayList get|get|get(i)',
                '3 Assignment|arithmetic|addition|comparison|swap|assigning a variable',
                '4 ArrayList add at the end|add|append|add to end',
                '4 size|length|isEmpty',
                '4 enqueue',
                '5 dequeue|circular queue dequeue~O(1) with a circular queue. Shifting every element forward instead costs O(n).'] },
              { c: 'B2.4.1', q: 'Identify one operation that takes O(n) time in the worst case.', a: [
                '1 Linear search|search|sequential search|searching an unsorted array|contains|indexOf',
                '2 Array traversal|traversal|loop through an array|printing an array|iterating|for loop|single loop|traverse',
                '2 Sum|total|average|sum of an array',
                '2 Find the maximum|max|min|maximum|minimum|largest|smallest|find max|find min',
                '3 Count|counting',
                '4 Reverse|copy|reversing an array|copying an array',
                '5 Insert at the front of an ArrayList|shifting|shift|insert at index 0|remove first|insert|inserting|insertion in the middle|delete|deleting~Every later element has to move one place.'],
                x: ['Binary search~Binary search is O(log n): it halves the range each step.', 'Bubble sort|selection sort|sorting|sort~These sorts are O(n²).'] },
              { c: 'B2.4.3', q: 'Identify one algorithm or pattern that takes O(n²) time.', a: [
                '1 Bubble sort|bubble',
                '1 Selection sort|selection',
                '3 Nested loops|nested loop|two nested loops|nested for loops|double loop|loop inside a loop',
                '3+ Insertion sort|insertion',
                '4+ Quicksort worst case|quicksort|quick sort',
                '5 Traversing an n × n 2D array|2d array|2d array traversal|matrix|grid|n by n|printing a 2d array|comparing every pair|all pairs~n rows × n columns = n² visits.'] },
              { c: 'B2.4.1', q: 'State one thing Big O notation ignores.', a: [
                '1 Constants|constant factors|coefficients|constant|constant multipliers|coefficient',
                '3 Lower-order terms|smaller terms|lower order terms|less significant terms|low order terms',
                '4 Hardware|processor speed|cpu speed|computer speed|the computer|machine',
                '5 Programming language|language|compiler|implementation details~Big O describes growth, so it holds in Java, in Python or on paper.'] }
            ]
          },
          {
            id: 'ib-b2-files', code: 'B2.1.3 · B2.5', title: 'Exceptions and files',
            covers: 'try, catch, finally, error types, reading and writing text files',
            prompts: [
              { c: 'B2.1.3', q: 'State one keyword used in Java exception handling.', a: [
                '1 try', '1 catch', '2 finally', '3 throw',
                '5 throws~Goes in a method header to pass a checked exception to the caller.'] },
              { c: 'B2.1.3', q: 'State one Java exception class.', a: [
                '1 NullPointerException|null pointer|npe|nullpointer',
                '1 ArrayIndexOutOfBoundsException|array index out of bounds|out of bounds|arrayindexoutofbounds',
                '2 ArithmeticException|arithmetic|divide by zero|division by zero',
                '2 FileNotFoundException|file not found|filenotfound',
                '2 IOException|io|io exception',
                '3 NumberFormatException|number format|numberformat',
                '3 IndexOutOfBoundsException|indexoutofbounds|index out of bounds',
                '3 Exception',
                '4 StringIndexOutOfBoundsException|string index out of bounds',
                '4 IllegalArgumentException|illegal argument',
                '4 ClassCastException|class cast',
                '5 InputMismatchException|input mismatch~Thrown when Scanner.nextInt() meets text that is not a number.'] },
              { c: 'B2.5.1', q: 'State one Java class used to read or write a text file.', a: [
                '1 Scanner', '1 File',
                '2 FileWriter|file writer',
                '3 BufferedReader|buffered reader',
                '3 FileReader|file reader',
                '3 PrintWriter|print writer',
                '4 Files|path|paths',
                '4 FileInputStream|fileoutputstream|file input stream',
                '5 BufferedWriter|buffered writer~Wraps a FileWriter so many small writes reach the disk in fewer steps.'] },
              { c: 'B2.5.1', q: 'State one file operation.', a: [
                '1 Open|opening', '1 Read|reading', '1 Write|writing', '2 Close|closing',
                '3 Create|creating|make', '4 Delete|deleting|remove',
                '5 Append|appending|add to end~Writes after the existing content instead of replacing it.'] },
              { c: 'B2.1.3', q: 'State one type of programming error.', a: [
                '1 Syntax error|syntax|compile-time error|compile error|compiler error|compile time|compilation error',
                '2 Logic error|logic|logical error|logical|semantic error',
                '5 Run-time error|runtime|run time|runtime error|exception|exceptions~The program compiles, then stops while it is running.'] },
              { c: 'B2.5.1', q: 'Identify one problem a program can meet when it reads a file.', a: [
                '1 File not found|missing file|file missing|file does not exist|not found|no file|wrong path|wrong file name|wrong filename|bad path|doesnt exist|file doesnt exist|filenotfoundexception',
                '2 Malformed data|wrong format|bad data|invalid data|corrupt|corrupted|corrupted file|wrong data type|missing values|malformed|bad format|invalid format|formatting',
                '4 Permission denied|no permission|permissions|access denied|no access|read only',
                '4 Empty file|empty|blank file|no data',
                '4 Wrong encoding|encoding',
                '5 File left open|not closed|file not closed|resource leak|forgot to close|file already open|locked|file in use~Close the file so the system can release it.'] },
              { c: 'B2.5.1', q: 'Identify one character used to separate values in a text file.', a: [
                '1 Comma|,|commas|csv',
                '2 Tab|tabs|\\t|tsv',
                '2 Space|spaces|whitespace',
                '3 New line|newline|line break|\\n|enter|line',
                '4 Semicolon|;',
                { t: 5, d: 'Pipe', al: ['|', 'vertical bar', 'bar'], n: 'The | character. Used when the data itself contains commas.' }] },
              { c: 'B2.1.3', q: 'State one piece of information in a Java stack trace.', a: [
                '1 Line number|line|line numbers|which line',
                '1 Exception type|exception name|type of exception|exception|error type|name of the exception|exception class|type',
                '2 Error message|message|description|detail message',
                '3 Method name|method|methods|call chain|method calls|which method|call stack',
                '5 Class or file name|file name|class name|class|file|filename|classname~Each line of the trace names the class and the file as well as the method.'] }
            ]
          },
          {
            id: 'ib-b3-oop', code: 'B3.1', title: 'Object-oriented programming',
            covers: 'Classes, objects, UML, static members, encapsulation, inheritance',
            prompts: [
              { c: 'B3.1.4', q: 'State one Java access modifier.', a: [
                '1 public', '1 private', '3 protected',
                '5 default|package-private|package private|no modifier|package|none~Writing no modifier at all gives package-level access.'] },
              { c: 'B3.1.1', q: 'State one core concept of object-oriented programming.', a: [
                '1 Encapsulation|data hiding|information hiding',
                '1 Inheritance',
                '2 Polymorphism',
                '2 Classes and objects|class|object|classes|objects',
                '5 Abstraction|abstract~Showing what an object does while hiding how it does it.'] },
              { c: 'B3.1.2', q: 'State one thing shown in a UML class diagram.', a: [
                '1 Class name|name|name of the class',
                '1 Attributes|fields|instance variables|variables|attribute|properties|data',
                '1 Methods|operations|method|behaviours|functions',
                '3 Visibility|access modifiers|plus and minus|+ and -|public private|visibility symbols|+ -',
                '4 Data types|types|return types|return type|parameter types|type',
                '4 Parameters|parameter|arguments',
                '5 Relationships|inheritance arrow|arrows|arrow|relationship|inheritance|association|lines between classes~The lines between boxes, such as a hollow triangle for inheritance.'] },
              { c: 'B3.1.3', q: 'State one kind of method written in a class.', a: [
                '1 Constructor|constructors',
                '1 Accessor (getter)|get method|getters|accessors',
                '1 Mutator (setter)|set method|setters|mutators',
                '3 toString|to string',
                '3 Static method|static|class method',
                '4 main|main method',
                '4 equals',
                '5 Helper method|helper|private method|private helper|support method~A private method that other methods in the class call.'] },
              { c: 'B3.1', q: 'State one Java keyword used when you define or use classes.', a: [
                '1 class', '1 new', '2 this', '2 static', '2 public', '2 private', '3 extends', '3 protected',
                '4 final', '4 null', '4 void|return',
                '4+ abstract', '4+ interface', '4+ implements',
                '5 super~Calls the superclass constructor or a superclass method.'] },
              { c: 'B3.1.1', q: 'State one advantage of object-oriented programming.', a: [
                '1 Reusability|reuse|code reuse|reusable|reusable code|reusing code|less repeated code',
                '2 Modularity|modular|organisation|organization|organized|organised|structure|breaks into parts',
                '2 Easier maintenance|maintenance|maintainability|easier to maintain|easier to update|easier to change|maintainable',
                '3 Data hiding|security|encapsulation|protects data|data protection|data security',
                '3 Models the real world|real world|real-world modelling|models real objects|real life',
                '4 Easier testing and debugging|testing|debugging|easier to debug|easier to test',
                '5 Extensibility|scalability|extensible|scalable|easier to extend|easy to add features|flexibility|flexible~New classes can be added without rewriting the old ones.'] },
              { c: 'B3.1.1', q: 'State one thing every object has.', a: [
                '1 State (attributes)|data|fields|properties|instance variables|values',
                '2 Behaviour (methods)|behavior|actions|operations',
                '5 Identity|unique identity|reference|memory address|address|a name~Two objects with equal state are still two separate objects.'] },
              { c: 'B3.1.5', q: 'State one static method or constant from the Java library.', a: [
                '1 Math.random|random',
                '1 Math.sqrt|sqrt|square root',
                '2 Math.pow|pow|power',
                '2 Math.abs|abs|absolute value',
                '3 Math.max|max', '3 Math.min|min', '3 Math.round|round', '3 Math.PI|pi',
                '3 Integer.parseInt|parseint|parse int',
                '4 Double.parseDouble|parsedouble',
                '4 String.valueOf|valueof',
                '4 Math.floor|floor', '4 Math.ceil|ceil',
                '4 System.out.println|println|system.out',
                '5 Integer.MAX_VALUE|max_value|max value|integer.min_value|min_value~A static constant: 2,147,483,647.'] }
            ]
          }
        ]
      },
      {
        title: 'Theme A · Concepts of computer science',
        units: [
          {
            id: 'ib-a3-design', code: 'A3.1 · A3.2', title: 'Database design',
            covers: 'Tables and keys, ERDs, anomalies, normalization to 3NF',
            prompts: [
              { c: 'A3.2.4', q: 'State one type of key in a relational database.', a: [
                '1 Primary key|primary|pk',
                '1 Foreign key|foreign|fk',
                '3 Composite key|composite|compound key',
                '4 Candidate key|candidate',
                '4 Secondary key|alternate key|secondary|alternate',
                '5 Concatenated key|concatenated~Several attributes joined into one value that acts as the key.'] },
              { c: 'A3.2.6', q: 'State one type of anomaly in an unnormalized table.', a: [
                '1 Update anomaly|update|modification|modification anomaly',
                '2 Deletion anomaly|deletion|delete',
                '5 Insertion anomaly|insertion|insert~You cannot add one fact without also having another.'] },
              { c: 'A3.2.5', q: 'State one type of dependency checked during normalization.', a: [
                '1 Partial dependency|partial',
                '2 Transitive dependency|transitive',
                '5 Functional dependency|functional~The general idea: one attribute’s value determines another’s.'] },
              { c: 'A3.2.5', q: 'State one normal form.', a: [
                '1 1NF|first normal form|first|1st normal form|1',
                '2 3NF|third normal form|third|3rd normal form|3',
                '3+ BCNF|boyce-codd normal form|boyce codd|3.5nf',
                '4+ 4NF|fourth normal form',
                '5 2NF|second normal form|second|2nd normal form|2~No partial dependencies: every non-key attribute depends on the whole key.'] },
              { c: 'A3.2.2', q: 'State one cardinality of a relationship in an ERD.', a: [
                '1 One-to-many|1:m|1:n|one to many|1 to many|1-m|1-n|1:many|many to one|m:1',
                '2 Many-to-many|m:n|m:m|many to many|n:m|many-many|n:n',
                '5 One-to-one|1:1|one to one|1 to 1|1-1~The rarest in practice, such as one person and one passport.'] },
              { c: 'A3.2.2', q: 'State one component of an entity–relationship diagram.', a: [
                '1 Entity|entities|table|tables|rectangle',
                '1 Attribute|attributes|fields|columns',
                '1 Relationship|relationships|lines|line',
                '3 Cardinality|crow’s foot|crows foot|crow foot',
                '3 Primary key|pk|key|keys|foreign key|fk',
                '5 Modality|optionality|optional|mandatory|participation~The minimum: whether an instance must take part in the relationship.'] },
              { c: 'A3.1.1', q: 'State one benefit of a relational database.', a: [
                '1 Reduced redundancy|less redundancy|reduced data duplication|less duplication|no duplicate data|no repeated data|redundancy|reduces redundancy|duplication|less repetition',
                '1 Data integrity|integrity|accuracy|referential integrity',
                '2 Data consistency|consistency|consistent',
                '3 Security features|security|access control|permissions',
                '3 Data retrieval|queries|querying|sql|easy to query|retrieval|efficient retrieval|searching',
                '3 Scalability|scalable',
                '4 Concurrency control|concurrency|concurrent access|multi-user|multiple users',
                '4 Reliable transaction processing|transactions|reliable transactions|acid',
                '5 Community support|community|support|documentation~Mature products with wide support. It is on the syllabus list.'] },
              { c: 'A3.1.1', q: 'State one limitation of a relational database.', a: [
                '1 Rigid schema|rigid|inflexible|fixed schema|hard to change|rigid structure|not flexible|inflexible schema',
                '2 Design complexity|complex design|complexity|complex|hard to design|complicated',
                '2 Big data scalability issues|scalability|big data|scaling|does not scale|scale',
                '3 Unstructured data handling|unstructured data|unstructured|images and video',
                '4 Hierarchical data handling|hierarchical data|hierarchical|hierarchy|tree data|nested data',
                '5 Object-relational impedance mismatch|impedance mismatch|object relational mismatch|mismatch|object-relational mismatch~Objects in code do not map neatly onto rows in tables.'] },
              { c: 'A3.1.1', q: 'State one word used for a table, a row or a column in a relational database.', a: [
                '1 Table', '1 Row|rows', '1 Column|columns', '2 Record|records', '2 Field|fields',
                '3 Attribute|attributes', '3 Entity', '4 Tuple|tuples',
                '5 Relation~The formal name for a table.'],
                x: ['Relationship~A relationship links two tables. A relation is the table itself.'] },
              { c: 'A3.2.7', q: 'State one reason to denormalize a database.', a: [
                '1 Faster queries|faster reads|speed|performance|faster retrieval|read performance|quicker queries|faster',
                '2 Fewer joins|less joins|avoid joins|no joins|reduce joins',
                '3 Simpler queries|simpler sql|easier queries|simplicity',
                '5 Reporting and analytics|reporting|analytics|data warehouse|read-heavy systems|reports|dashboards~Read-heavy systems accept some redundancy in exchange for speed.'] },
              { c: 'A3.2.7', q: 'State one cost of denormalization.', a: [
                '1 Redundancy|duplicate data|repeated data|data duplication|redundant data|duplication',
                '2 Inconsistency|anomalies|update anomalies|inconsistent data|data integrity|integrity|anomaly',
                '3 More storage|storage|more space|larger database|disk space',
                '5 Slower or harder updates|slower writes|updates in several places|harder updates|write performance|slower updates|more complex updates|slower inserts~One fact now lives in several rows, and each must be changed.'] },
              { c: 'A3.2.5', q: 'State one rule a table must follow to be in first normal form.', a: [
                '1 Atomic values|atomic|one value per cell|single values|no multiple values in a cell|single value in each cell|indivisible values',
                '2 No repeating groups|no repeated columns|repeating groups|no repeating columns|no repeated groups',
                '3 A primary key|primary key|unique rows|each row unique|no duplicate rows|unique identifier|key',
                '5 One type of data in each column|same data type in a column|each column one type|consistent data type|same type|one data type per column~Every value in a column comes from the same domain.'] }
            ]
          },
          {
            id: 'ib-a3-sql', code: 'A3.2 · A3.3', title: 'Schemas and SQL',
            covers: 'Schemas, data types, DDL and DML, SELECT queries',
            prompts: [
              { c: 'A3.3.2', q: 'State one clause or keyword in a SELECT query.', a: [
                '1 SELECT', '1 FROM', '1 WHERE',
                '2 ORDER BY|order|orderby',
                '2 JOIN|inner join',
                '3 GROUP BY|group|groupby',
                '3 DISTINCT',
                '4 ON', '4 AS|alias',
                '4 AND|or|not|between|like',
                '4+ LIMIT',
                '5 HAVING~Filters groups after GROUP BY. WHERE filters rows before it.'] },
              { c: 'A3.3.2', q: 'State one SQL aggregate function.', a: [
                '1 COUNT|count(*)', '1 SUM', '2 AVG|average', '2 MAX|maximum',
                '5 MIN|minimum~Smallest value in a column. It also works on dates and text.'] },
              { c: 'A3.3.1', q: 'State one SQL statement that belongs to the DML.', a: [
                '1 INSERT|insert into', '1 UPDATE', '2 DELETE|delete from',
                '5 SELECT~Retrieving data counts as data manipulation too.'],
                x: ['CREATE|create table|drop|alter|drop table|alter table~That changes the structure, so it is DDL.'] },
              { c: 'A3.3.1', q: 'State one SQL statement that belongs to the DDL.', a: [
                '1 CREATE|create table|create database|create index',
                '2 DROP|drop table',
                '4+ TRUNCATE',
                '5 ALTER|alter table~Changes an existing table, for example to add a column.'],
                x: ['INSERT|insert into|update|delete|select~That changes or reads data, so it is DML.'] },
              { c: 'A3.3.2', exact: true, q: 'State one operator or keyword used in a WHERE condition.', a: [
                '1 =|equals|equal',
                '1 AND', '1 OR',
                '2 >|greater than|<|less than|>=|<=',
                '2 LIKE', '2 BETWEEN', '2 NOT',
                '3 <>|!=|not equal|not equal to',
                '4 IN',
                '5 IS NULL|null|is not null|isnull~= NULL never matches. Test for missing values with IS NULL.'] },
              { c: 'A3.2.3', q: 'State one SQL data type.', a: [
                '1 INTEGER|int|integers',
                '1 VARCHAR|varchar(n)|varchar2',
                '2 TEXT|string',
                '2 DATE',
                '3 REAL|float|double',
                '3 BOOLEAN|bool',
                '3 CHAR|character',
                '4 DATETIME|timestamp|time',
                '4 BLOB|binary',
                '5 DECIMAL|numeric|number~Exact decimals, so it is the right type for money.'] },
              { c: 'A3.2.1', q: 'State one type of database schema.', a: [
                '1 Conceptual|conceptual schema',
                '2 Logical|logical schema',
                '5 Physical|physical schema~How the data is actually stored: the CREATE TABLE statements, types and indexes.'] },
              { c: 'A3.3.1', q: 'State one constraint you can write in CREATE TABLE.', a: [
                '1 PRIMARY KEY|primary|pk',
                '1 FOREIGN KEY|foreign|fk|references',
                '2 NOT NULL|notnull',
                '3 UNIQUE',
                '4 DEFAULT',
                '4 AUTOINCREMENT|auto_increment|auto increment',
                '5 CHECK~Rejects any row that fails a condition, such as CHECK (age >= 0).'] }
            ]
          },
          {
            id: 'ib-a1-arch', code: 'A1.1', title: 'Computer architecture',
            covers: 'CPU, registers and buses, memory, storage, compression, cloud',
            prompts: [
              { c: 'A1.1.1', q: 'State one CPU register.', a: [
                '1 Program counter (PC)',
                '2 Accumulator (AC)|acc',
                '2 Memory address register (MAR)',
                '3 Memory data register (MDR)|memory buffer register|mbr',
                '5 Instruction register (IR)|current instruction register|cir~Holds the instruction while it is decoded and executed.'] },
              { c: 'A1.1.1', q: 'State one component of the CPU.', a: [
                '1 Arithmetic logic unit (ALU)|arithmetic and logic unit',
                '1 Control unit (CU)',
                '2 Registers|register',
                '3 Cache|cache memory',
                '3 Buses|bus',
                '4 Cores|core',
                '5 Clock|system clock|internal clock~Sets the pace: one tick for each step of the cycle.'] },
              { c: 'A1.1.1', q: 'State one bus that connects the CPU to memory.', a: [
                '1 Data bus|data',
                '2 Address bus|address',
                '5 Control bus|control~Carries signals such as read, write and clock.'] },
              { c: 'A1.1.4', q: 'State one type of primary memory.', a: [
                '1 RAM|random access memory|main memory',
                '2 ROM|read only memory|read-only memory',
                '3 Cache|cache memory|l1|l2|l3',
                '5 Registers|register~The smallest and fastest memory, inside the CPU itself.'],
                x: ['SSD|HDD|hard drive|hard disk|usb|flash drive~That is secondary storage: it keeps data without power.'] },
              { c: 'A1.1.7', q: 'State one secondary storage device.', a: [
                '1 Hard disk drive (HDD)|hard drive|hard disk|magnetic disk',
                '1 Solid-state drive (SSD)|solid state drive|solid state',
                '2 USB flash drive|usb|flash drive|usb stick|pen drive|thumb drive|usb drive',
                '2 Optical disc|cd|dvd|blu-ray|optical|optical drive|cd-rom|bluray',
                '3 Memory card|sd card|sd|microsd|memory cards',
                '4 Network attached storage (NAS)',
                '4+ Magnetic tape|tape',
                '5 eMMC|embedded multimediacard|emmc storage~Flash storage soldered to the board in phones and low-cost laptops.'],
                x: ['RAM|ROM|cache~That is primary memory.', 'Cloud|cloud storage~The cloud is a service. The devices behind it are HDDs and SSDs.'] },
              { c: 'A1.1.5', q: 'State one Little Man Computer instruction.', a: [
                '1 LDA|load', '1 ADD', '2 STA|store', '2 SUB|subtract', '2 HLT|halt|stop|cob',
                '3 INP|input|in', '3 OUT|output',
                '4 BRA|branch always|branch', '4 BRZ|branch if zero', '4 DAT|data',
                '5 BRP|branch if positive~Branches when the accumulator is zero or positive.'] },
              { c: 'A1.1.9', q: 'State one cloud service model.', a: [
                '1 Software as a service (SaaS)',
                '2 Platform as a service (PaaS)',
                '5 Infrastructure as a service (IaaS)~You rent the servers and storage, and manage everything above them.'] },
              { c: 'A1.1.8', q: 'State one term or technique from data compression.', a: [
                '1 Lossy|lossy compression',
                '1 Lossless|lossless compression',
                '2 Run-length encoding (RLE)|run length|run-length',
                '4 Quantization|quantisation',
                '4+ Huffman coding|huffman',
                '4+ Dictionary coding|lzw|dictionary',
                '5 Transform coding|transform|dct~The lossy method behind JPEG: transform, quantize, then encode.'] },
              { c: 'A1.1.2', q: 'Identify one workload that suits a GPU.', a: [
                '1 Graphics rendering|graphics|video games|gaming|rendering|3d rendering|games|3d graphics',
                '2 Machine learning|ai|training neural networks|neural networks|deep learning|ml|training ai|ai training|image generation|artificial intelligence',
                '3 Video editing|video encoding|video processing|video|image processing',
                '4 Cryptocurrency mining|crypto mining|mining|bitcoin mining|crypto',
                '5 Scientific simulation|simulation|simulations|weather modelling|physics simulation|scientific computing|modelling~Many small calculations that can all run in parallel.'] },
              { c: 'A1.1.4', q: 'State one property used to compare primary memory with secondary storage.', a: [
                '1 Volatility|volatile|keeps data without power|loses data when power is off|non-volatile|persistence',
                '1 Speed|access speed|access time|faster|read speed',
                '2 Capacity|size|storage capacity|how much it holds',
                '3 Cost|price|cost per gigabyte|cost per gb|cost per byte',
                '5 Direct access by the CPU|cpu access|directly accessible|accessed directly by the cpu|proximity to the cpu|location~The CPU reads primary memory directly. Data in secondary storage must be loaded into RAM first.'] },
              { c: 'A1.1.5', q: 'State one register that changes during the fetch stage.', a: [
                '1 Program counter (PC)',
                '2 Memory address register (MAR)',
                '3 Memory data register (MDR)|mbr|memory buffer register',
                '5 Instruction register (IR)|cir|current instruction register~The fetched instruction is copied from the MDR into the IR, ready to decode.'],
                x: ['Accumulator|ac|acc~The accumulator changes in the execute stage, not during fetch.'] },
              { c: 'A1.1.4', q: 'State one term used to describe how a cache behaves.', a: [
                '1 Cache hit|hit',
                '2 Cache miss|miss',
                '3 Cache levels|l1|l2|l3|levels|level 1|level 2|level 3',
                '4+ Locality of reference|locality|temporal locality|spatial locality',
                '5 Hit rate|hit ratio|miss rate~The share of requests served from the cache. Higher means faster.'] }
            ]
          },
          {
            id: 'ib-a1-data', code: 'A1.2.1–2', title: 'Data representation',
            covers: 'Binary and hexadecimal, text, images and sound',
            prompts: [
              { c: 'A1.2.1', q: 'State one number system used in computing.', a: [
                '1 Binary|base 2|base-2',
                '2 Hexadecimal|hex|base 16|base-16',
                '4+ Octal|base 8|base-8',
                '5 Decimal|denary|base 10|base-10~Base 10 counts too: it is what you convert to and from.'] },
              { c: 'A1.2.2', q: 'State one character encoding.', a: [
                '1 ASCII', '2 Unicode', '3 UTF-8|utf8',
                '4 Extended ASCII|8-bit ascii|extended',
                '4 UTF-32|utf32',
                '5 UTF-16|utf16~The encoding Java uses for char and String.'] },
              { c: 'A1.2.2', q: 'State one unit of data size.', a: [
                '1 Bit|bits|b', '1 Byte|bytes', '1 Kilobyte|kb|kilobytes',
                '2 Megabyte|mb|megabytes', '2 Gigabyte|gb|gigabytes',
                '3 Terabyte|tb|terabytes', '4 Petabyte|pb|petabytes',
                '4 Kibibyte|kib|mebibyte|mib|gibibyte|gib',
                '4 Word',
                '5 Nibble|nybble~Four bits: exactly one hexadecimal digit.'] },
              { c: 'A1.2.2', q: 'State one factor that affects the file size of a bitmap image.', a: [
                '1 Resolution|width|height|number of pixels|pixels|dimensions|image size|width and height|pixel count|size',
                '2 Colour depth|bit depth|color depth|bits per pixel|number of colours|number of colors|colors|colours',
                '4 Metadata',
                '5 Compression|file format|format|compressed~The same pixels take less space as a PNG or a JPEG than as raw data.'] },
              { c: 'A1.2.2', q: 'State one factor that affects the file size of a sound recording.', a: [
                '1 Sample rate|sampling rate|sampling frequency|sample frequency|samples per second|frequency',
                '2 Duration|length|time|length of recording|seconds',
                '2 Bit depth|sample resolution|bits per sample|sample size|resolution',
                '4 Compression|format|file format',
                '5 Number of channels|channels|stereo|mono|mono or stereo~Stereo stores two streams, so it doubles the size.'] },
              { c: 'A1.2.1', q: 'Identify one place where hexadecimal is used.', a: [
                '1 Colour codes|colours|colors|html colours|rgb|color codes|css|web colours|hex colours|hex codes|html',
                '2 MAC addresses|mac address|mac',
                '3 Memory addresses|memory address|memory locations|addresses|memory dumps|memory',
                '4 IPv6 addresses|ipv6',
                '4 Error codes|error code',
                '5 Machine code|assembly|opcodes|machine code listings|debugging|instructions~One hex digit stands for four bits, so long binary is easier to read.'] },
              { c: 'A1.2.2', q: 'State one kind of data a computer stores in binary.', a: [
                '1 Text|characters|strings|letters',
                '1 Images|pictures|photos|image',
                '2 Numbers|integers|number|integer',
                '2 Sound|audio|music',
                '3 Video|videos',
                '4 Boolean values|booleans|true and false|boolean',
                '4 Colours|colors|colour',
                '5 Instructions|programs|machine code|program|code|software~Programs are stored as binary in the same memory as data.'] },
              { c: 'A1.2.2', q: 'State one channel stored for each pixel of a 32-bit colour image.', a: [
                '1 Red|r', '1 Green|g', '1 Blue|b',
                '5 Alpha|transparency|opacity|a~The fourth 8 bits: how transparent the pixel is.'] }
            ]
          },
          {
            id: 'ib-a1-logic', code: 'A1.2.3–5 · A1.3', title: 'Logic and operating systems',
            covers: 'Logic gates, Boolean algebra, OS functions, scheduling, interrupts',
            prompts: [
              { c: 'A1.2.3', q: 'State one logic gate.', a: [
                '1 AND', '1 OR', '1 NOT|inverter', '2 NAND', '2 XOR|exclusive or|eor', '3 NOR',
                '5 XNOR|exclusive nor~Outputs 1 when both inputs are the same.'] },
              { c: 'A1.2.4', q: 'State one way to represent a logic function.', a: [
                '1 Truth table|truth tables',
                '2 Boolean expression|boolean algebra|expression|algebra|equation',
                '2 Logic diagram|logic circuit|circuit diagram|circuit|gate diagram|logic gates',
                '5 Karnaugh map|k-map|kmap|k map~A grid that groups 1s so you can simplify the expression.'] },
              { c: 'A1.2.4', q: 'State one law of Boolean algebra.', a: [
                '1 De Morgan’s law|de morgan|demorgan|de morgans|demorgans law|de morgans laws',
                '2 Commutative law|commutative',
                '2 Associative law|associative',
                '3 Distributive law|distributive',
                '3 Double negation|involution|double not',
                '4 Identity law|identity',
                '4 Complement law|complement|inverse law',
                '4 Idempotent law|idempotent',
                '4 Annulment law|null law|annulment|domination',
                '5 Absorption law|absorption~A + A·B = A. The extra term is absorbed.'] },
              { c: 'A1.3.2', q: 'State one function of an operating system.', a: [
                '1 Memory management|memory|managing memory|ram management',
                '1 File management|files|file system|managing files',
                '2 Process scheduling|scheduling|process management|multitasking|processes|cpu scheduling|task management',
                '2 Device management|devices|drivers|input/output|io|peripherals|device drivers|i/o management|hardware management',
                '2 User interface|gui|interface|ui|graphical user interface',
                '3 Security|user accounts|access control|authentication|permissions',
                '4 Networking|network management|network',
                '5 Virtualization|virtualisation|virtual machines|vm~Presenting one physical machine as several virtual ones.'] },
              { c: 'A1.3.3', q: 'State one CPU scheduling algorithm.', a: [
                '1 First come, first served (FCFS)|first come first serve|first in first out|fifo',
                '1 Round robin|rr',
                '3 Priority scheduling|priority',
                '3+ Shortest job first|sjf|shortest job next',
                '5 Multilevel queue|multi-level queue|multilevel|multilevel queue scheduling|mlq~Separate queues for different kinds of process, each with its own rules.'] },
              { c: 'A1.3.3', q: 'State one term used to describe CPU scheduling.', a: [
                '1 Starvation',
                '2 Time slice|quantum|time quantum|timeslice',
                '2 Priority|priorities',
                '2 Waiting time|wait time',
                '3 Queue|ready queue',
                '3 Turnaround time|turnaround',
                '3 Context switch|context switching',
                '4 Pre-emption|preemption|preemptive|pre-emptive',
                '4 Burst time|burst',
                '4+ Ageing|aging',
                '5 Throughput~How many processes finish per unit of time.'] },
              { c: 'A1.3.4', q: 'State one factor to weigh when choosing between polling and interrupts.', a: [
                '1 CPU processing overhead|overhead|cpu overhead|cpu usage|cpu time|processing overhead|efficiency|cpu',
                '2 Event frequency|frequency|how often|how often events happen',
                '3 Power source|power|battery|power consumption|energy|battery life|battery or mains',
                '3 Controlled latency|latency|response time|speed of response|delay|real time|responsiveness',
                '4 Event predictability|predictability|predictable',
                '5 Security concerns|security~An interrupt line is one more way in for an attacker.'] },
              { c: 'A1.3.4', q: 'Identify one event that raises an interrupt.', a: [
                '1 Key press|keyboard|key pressed|typing|pressing a key|keystroke',
                '1 Mouse click|mouse|mouse movement|click|mouse move|touch|touchscreen',
                '3 Timer|clock|timer tick|system timer|time slice ends',
                '3 Network packet arrives|network|packet|data arrives|nic|incoming data',
                '4 Disk operation finishes|disk|i/o complete|io complete|file read complete|disk read|printer|printer out of paper',
                '4 Software error|division by zero|divide by zero|exception|error|invalid instruction',
                '5 Power failure|power|low battery|power button|power loss~Among the highest priority: the system has moments to save its state.'] }
            ]
          },
          {
            id: 'ib-a2-net', code: 'A2.1–A2.3', title: 'Networks',
            covers: 'Network types, devices, protocols, topologies, IP addressing, packets',
            prompts: [
              { c: 'A2.1.1', q: 'State one type of network.', a: [
                '1 Local area network (LAN)',
                '1 Wide area network (WAN)',
                '2 Virtual private network (VPN)',
                '3 Wireless LAN (WLAN)|wifi|wi-fi|wireless network|wireless',
                '4+ Metropolitan area network (MAN)',
                '4+ Storage area network (SAN)',
                '5 Personal area network (PAN)|bluetooth~A few metres around one person: a phone, a watch, earbuds.'],
                x: ['Internet|the internet~The Internet is one example of a WAN.'] },
              { c: 'A2.1.3', q: 'State one network device.', a: [
                '1 Router|routers', '1 Switch|switches', '2 Modem', '2 Firewall',
                '3 Wireless access point (WAP)|access point|ap',
                '3+ Hub',
                '4 Network interface card (NIC)|network card|network adapter|ethernet card',
                '4+ Repeater|bridge',
                '5 Gateway~Joins two networks that use different protocols and translates between them.'] },
              { c: 'A2.1.4', q: 'State one network protocol.', a: [
                '1 HTTP', '1 HTTPS',
                '1 TCP|transmission control protocol',
                '2 IP|internet protocol|tcp/ip',
                '3 UDP|user datagram protocol',
                '3+ DNS', '3+ FTP|sftp', '4+ SMTP|imap|pop3|pop', '4+ SSH|tls|ssl',
                '5 DHCP|dynamic host configuration protocol~Hands each device an IP address when it joins the network.'] },
              { c: 'A2.2.1', q: 'State one network topology.', a: [
                '1 Star', '2 Mesh|full mesh|partial mesh', '2+ Bus', '3+ Ring', '4+ Tree',
                '5 Hybrid~A mix, such as several stars joined by a mesh backbone.'] },
              { c: 'A2.3.2', q: 'State one transmission medium.', a: [
                '1 Fibre optic|fiber|fibre|fiber optic|optical fibre|fibre optic cable|optical fiber',
                '1 Wireless|wifi|wi-fi|radio|radio waves|air',
                '4 Microwave|satellite|bluetooth|infrared',
                '4+ Coaxial cable|coax|coaxial',
                '5 Twisted pair|ethernet cable|utp|copper|ethernet|copper cable|cat5|cat6|twisted pair cable|copper wire|stp~The copper cable in most wired LANs. The twists cut interference.'] },
              { c: 'A2.3.3', q: 'State one item carried in a packet.', a: [
                '1 Destination address|destination ip|destination|destination ip address|receiver address|ip address|address|ip addresses',
                '1 Source address|source ip|source|sender address|source ip address|sender',
                '2 Payload|data|the data|message|content|body',
                '3 Sequence number|packet number|order|sequence|packet order',
                '4 Checksum|error check|error checking|error detection|crc|parity',
                '4 Protocol|port|port number|header|packet length|length',
                '5 Time to live (TTL)|hop limit|hop count~Counts down at each router so a lost packet cannot circulate forever.'] },
              { c: 'A2.3.1', q: 'State one way to classify an IP address.', a: [
                '1 IPv4|ip version 4|version 4',
                '1 IPv6|ip version 6|version 6',
                '2 Public', '2 Private', '3 Static',
                '5 Dynamic~Assigned by DHCP for a limited time, so it can change.'] },
              { c: 'A2.2.4', q: 'State one way to divide a network into smaller parts.', a: [
                '1 VLAN|vlans|virtual lan|virtual local area network',
                '2 Subnetting|subnet|subnets|subnetwork',
                '5 Segmentation|network segmentation|segment|segments|segmenting~The general idea. Subnets and VLANs are two ways of doing it.'] },
              { c: 'A2.1.2', q: 'Identify one modern digital infrastructure.', a: [
                '1 The Internet|internet|world wide web|web',
                '1 Cloud computing|cloud|the cloud',
                '3 Distributed systems|distributed|distributed computing|distributed system',
                '4 Edge computing|edge',
                '5 Mobile networks|mobile|4g|5g|cellular|cellular network|mobile network|lte~Cell towers handing your connection over as you move.'] },
              { c: 'A2.2.3', q: 'State one advantage of a client–server network over peer-to-peer.', a: [
                '1 Central control|centralised management|central management|centralized management|easier to manage|central administration|control',
                '2 Better security|security|central security|access control',
                '3 Central backup|backups|backup|easier backup|centralised backup',
                '4 Scalability|scales better|scalable|handles more users',
                '5 Central updates|easier updates|software updates in one place|updates|one place to update|maintenance~Update the server once and every client sees the change.'] },
              { c: 'A2.3.3', q: 'State one step in packet switching.', a: [
                '1 Split the data into packets|split|break into packets|divide into packets|packetize|splitting',
                '2 Add a header|header|add addresses|label packets|add source and destination|add sequence numbers|addressing',
                '2 Route each packet independently|routing|route|routers forward packets|independent routes|different routes|forwarding',
                '3 Reassemble in order|reassemble|reassembly|put back in order|reorder|rebuild the message',
                '5 Resend lost packets|retransmit|resend|request missing packets|retransmission|error checking|acknowledgement|check for errors~The receiver checks what arrived, and anything missing or corrupted is sent again.'] },
              { c: 'A2.1.4', q: 'State one feature of TCP that UDP does not have.', a: [
                '1 Reliable delivery|reliability|reliable|guaranteed delivery|acknowledgements|acknowledgments|acks',
                '2 Ordered delivery|ordering|in order|sequence numbers|packets in order|sequencing',
                '3 A connection|handshake|connection-oriented|three-way handshake|connection|connection oriented',
                '3 Retransmission|resend lost packets|resending|error recovery|error correction',
                '5 Flow control|congestion control|flow and congestion control~TCP slows down when the receiver or the network cannot keep up.'],
                x: ['Speed|faster|low latency|fast~That is UDP’s advantage: it skips the checks.'] }
            ]
          },
          {
            id: 'ib-a2-sec', code: 'A2.4', title: 'Network security',
            covers: 'Firewalls, encryption, keys and digital certificates',
            prompts: [
              { c: 'A2.4.1', q: 'State one thing a firewall rule can check before it allows or blocks a packet.', a: [
                '1 Source IP address|source ip|source|source address|ip address|ip|sender|where it came from|ip addresses',
                '1 Destination IP address|destination ip|destination|destination address|where it is going',
                '2 Port number|port|ports|destination port',
                '3 Protocol|tcp or udp|protocol type|tcp|udp',
                '4 Direction|inbound or outbound|incoming or outgoing|inbound|outbound|incoming|outgoing',
                '4 MAC address|mac',
                '5 Packet contents|contents|payload|deep packet inspection|data|content|application|application data|keywords~Only an application-level firewall looks inside the packet.'] },
              { c: 'A2.4.1', q: 'State one kind of firewall.', a: [
                '1 Hardware firewall|hardware',
                '1 Software firewall|software',
                '3 Network firewall|network-based|network based|network',
                '3 Host-based firewall|host based|host|personal firewall',
                '4 Packet-filtering firewall|packet filtering|packet filter',
                '4+ Proxy firewall|proxy|application-level gateway|application firewall|application layer|next-generation|ngfw',
                '5 Stateful inspection firewall|stateful|stateful inspection~Remembers open connections, so replies to your requests are let back in.'] },
              { c: 'A2.4.4', q: 'State one key used in encryption.', a: [
                '1 Public key|public',
                '1 Private key|private',
                '3 Symmetric key|shared key|secret key|shared secret|symmetric|shared',
                '5 Session key|session~A one-time symmetric key agreed at the start of an HTTPS connection.'] },
              { c: 'A2.4.4', q: 'State one thing a digital certificate contains.', a: [
                '1 Owner’s name|domain name|owner|subject|name|website name|domain|organisation|organization|identity|owner name|website',
                '2 Public key|owners public key|the public key',
                '3 Issuer|certificate authority|ca|issuing authority|who issued it|issuer name',
                '3 Expiry date|validity period|expiration date|valid from|valid dates|expiry|dates|expiration|validity',
                '4 Serial number|serial',
                '5 Digital signature|signature|ca signature|signature of the ca~The CA signs the certificate, which is what makes it hard to forge.'],
                x: ['Private key~Never. The private key stays with its owner.'] },
              { c: 'A2.4.4', q: 'State one security goal that encryption and certificates support.', a: [
                '1 Confidentiality|privacy|secrecy|confidential',
                '2 Authentication|identity|authenticity|proving identity|verifying identity|trust',
                '3 Integrity|data integrity|not tampered with|tamper detection',
                '5 Non-repudiation|nonrepudiation|non repudiation~The sender cannot later deny having sent the message.'] },
              { c: 'A2.4.4', q: 'State one encryption algorithm or secure protocol.', a: [
                '1 HTTPS',
                '2 AES|advanced encryption standard',
                '2 RSA',
                '3 TLS|ssl|tls/ssl',
                '3 Caesar cipher|caesar|shift cipher',
                '4 SSH',
                '4 WPA2|wpa3|wpa',
                '4 DES|3des|triple des',
                '4 ECC|elliptic curve',
                '5 Diffie–Hellman|diffie hellman|dh|diffie-hellman key exchange~Lets two sides agree a shared key over an open channel.'],
                x: ['SHA|sha-256|md5|hashing|hash~That is a hash: one-way, with no key to reverse it.'] },
              { c: 'A2.4', q: 'Identify one threat that firewalls or encryption help to defend against.', a: [
                '1 Unauthorized access|hacking|hackers|unauthorised access|intrusion|hacker|break-in|intruders',
                '2 Eavesdropping|interception|sniffing|packet sniffing|snooping|wiretapping|intercepting data',
                '2 Malware|virus|viruses|worm|ransomware|trojan|worms',
                '2 Data theft|data breach|stolen data|stealing data|data leak',
                '3 Man-in-the-middle attack|mitm|man in the middle',
                '4 Denial of service|dos|ddos|denial-of-service',
                '4 Spoofing|ip spoofing|impersonation|phishing',
                '5 Port scanning|port scan|open ports|scanning~An attacker probing for open ports. A firewall closes the ones you do not need.'] },
              { c: 'A2.4.1', q: 'State one limitation of a firewall.', a: [
                '1 Phishing and social engineering|phishing|social engineering|human error|users clicking links|tricking users',
                '2 Insider threats|insiders|internal attacks|attacks from inside|inside the network|internal threats',
                '3 Malware already inside|usb|infected usb|malware on a usb drive|viruses already inside|malware|viruses',
                '3 Wrong or outdated rules|misconfiguration|bad rules|configuration|needs updating|rules must be maintained|outdated rules',
                '4 Encrypted traffic|encrypted data|cannot read encrypted packets|https traffic|encryption',
                '5 Slower traffic|performance|slows the network|latency|speed|bottleneck|slower network~Every packet is inspected, and that takes time.'] }
            ]
          },
          {
            id: 'ib-a4-ml', code: 'A4.1 · A4.4', title: 'Machine learning and ethics',
            covers: 'Types of learning, hardware, applications, ethical issues',
            prompts: [
              { c: 'A4.1.1', q: 'State one type of machine learning.', a: [
                '1 Supervised learning|supervised',
                '1 Unsupervised learning|unsupervised',
                '2 Reinforcement learning|reinforcement|rl',
                '3 Deep learning|deep|neural networks|dl',
                '4+ Semi-supervised learning|semi-supervised|self-supervised',
                '5 Transfer learning|transfer|fine-tuning|fine tuning~Start from a model trained on one task and adapt it to another.'] },
              { c: 'A4.1.2', q: 'State one hardware option for machine learning.', a: [
                '1 GPU|graphics processing unit|gpus|graphics card',
                '2 CPU|central processing unit',
                '2 Cloud platforms|cloud|cloud computing|cloud gpus|cloud servers',
                '3 Edge devices|edge|edge computing|phones|smartphone|iot devices',
                '4 TPU|tensor processing unit',
                '4 ASIC|application-specific integrated circuit|application specific integrated circuit',
                '4 High-performance computing (HPC)|supercomputer|supercomputers|cluster',
                '5 FPGA|field-programmable gate array|field programmable gate array~A chip whose circuits can be rewired after it is made.'] },
              { c: 'A4.4.1', q: 'State one ethical issue raised by machine learning.', a: [
                '1 Bias|algorithmic fairness|fairness|discrimination|biased data|unfairness',
                '1 Privacy|data privacy|surveillance|personal data',
                '3 Accountability|responsibility|who is responsible|liability',
                '3 Transparency|explainability|black box|explainable',
                '3 Societal impact|job losses|jobs|unemployment|job displacement|misinformation|deepfakes|employment',
                '4 Security|misuse',
                '4 Environmental impact|energy use|energy|environment|carbon footprint|electricity|power consumption|water use|climate',
                '5 Consent|permission|informed consent|copyright|data ownership~Whether people agreed to their data being used to train a model.'] },
              { c: 'A4.1.1', q: 'Identify one real-world application of machine learning.', a: [
                '1 Recommendation systems|recommendations|netflix|youtube|spotify|recommender|tiktok|recommendation',
                '1 Image recognition|face recognition|facial recognition|object detection|computer vision|face id',
                '1 Chatbots|chatgpt|large language models|llm|gemini|claude|language models|text generation',
                '2 Spam filtering|spam filter|spam|email filtering|spam detection',
                '2 Self-driving cars|autonomous vehicles|autonomous cars|tesla|driverless cars',
                '2 Voice assistants|speech recognition|siri|alexa|voice recognition',
                '3 Medical diagnosis|healthcare|disease detection|medicine|cancer detection|diagnosis',
                '3 Fraud detection|fraud',
                '3 Translation|google translate|machine translation',
                '3 Image generation|generative ai|ai art',
                '4 Game playing|alphago|chess|games',
                '4 Predictive text|autocomplete|autocorrect',
                '4 Weather forecasting|weather|stock prediction|forecasting',
                '5 Customer segmentation|market basket analysis|clustering customers|segmentation~Unsupervised learning at work: grouping customers nobody labelled.'] },
              { c: 'A4.1.1', q: 'State one kind of task a machine learning model performs.', a: [
                '1 Classification|classify|classifying',
                '2 Regression|predicting a number|prediction|predict',
                '3 Clustering|cluster|grouping',
                '3 Generation|generating|generative|content generation',
                '3 Recommendation|recommending',
                '4 Anomaly detection|outlier detection|anomalies',
                '4 Association rules|association|association rule mining',
                '5 Dimensionality reduction|dimension reduction|pca|feature reduction~Squeezing many features into a few while keeping the pattern.'] },
              { c: 'A4.1.1', q: 'State one stage in the life of a machine learning model.', a: [
                '1 Training|train|model training',
                '2 Data collection|collecting data|gathering data|data gathering|collection|data',
                '2 Testing|evaluation|validation|test|evaluate|testing and validation',
                '3 Data cleaning|preprocessing|data preparation|pre-processing|cleaning|labelling|labeling',
                '3 Deployment|deploy|release',
                '4 Fine-tuning|fine tuning|tuning|retraining',
                '4 Monitoring|maintenance',
                '5 Inference|prediction|using the model|predicting~The trained model answering new inputs. Its cost is paid on every request.'] },
              { c: 'A4.4.2', q: 'Identify one emerging technology that raises new ethical questions.', a: [
                '1 Artificial intelligence|ai|generative ai|pervasive ai|machine learning|chatbots',
                '2 Virtual reality|vr',
                '3 Augmented reality|ar',
                '3 Facial recognition|face recognition|surveillance|biometrics',
                '3 Deepfakes|deepfake',
                '3 Self-driving cars|autonomous vehicles|drones|robots|robotics',
                '3 Internet of things|iot|smart home|smart devices|wearables',
                '4 Brain–computer interfaces|bci|neuralink|brain computer interface|brain chips',
                '4 Blockchain|cryptocurrency|crypto|gene editing',
                '5 Quantum computing|quantum|quantum computers~It could break much of the encryption in use today.'] },
              { c: 'A4.1.1', q: 'State one technique used to build or adapt a large AI model.', a: [
                '1 Fine-tuning|fine tuning|finetuning',
                '2 Pretraining|pre-training|training|pretrain',
                '2 Transfer learning|transfer',
                '3 Reinforcement learning|rl|reinforcement',
                '3 Prompt engineering|prompting|prompts',
                '4+ Retrieval-augmented generation|rag|retrieval',
                '4 Distillation|knowledge distillation|distill',
                '5 Quantization|quantisation|quantize~Storing weights with fewer bits so the model fits on smaller hardware.'] }
            ]
          }
        ]
      },
      {
        title: 'Case study · Paper 1',
        units: [
          {
            id: 'ib-case', code: 'Case study 2027', title: 'Generative AI for image creation',
            covers: 'Visionary Studios: model types, diffusion, evaluation criteria, ethics',
            prompts: [
              { c: 'Case study', q: 'State one of the four criteria Visionary Studios uses to evaluate a model.', a: [
                '1 Output quality|quality|image quality',
                '2 Computational efficiency|efficiency|speed|cost|compute',
                '3 Flexibility|adaptability|flexible',
                '5 Scalability|scalable|scale~Whether the model can keep up with larger future projects.'] },
              { c: 'Case study', q: 'State one type of image-generation model or approach named in the case study.', a: [
                '1 Diffusion model|diffusion|ddpm|diffusion models',
                '1 Text-to-image|text to image|text-to-image model',
                '2+ GAN|generative adversarial network|gans',
                '3 Conditional model|conditional|conditional generation',
                '3 Image-to-image translation|image to image|image-to-image|img2img',
                '3+ VAE|variational autoencoder',
                '4 Class-conditional model|class conditional|class-conditional',
                '4+ Flow-based model|flow based|flow|flow-based',
                '4+ Hybrid model|hybrid',
                '5 Unconditional model|unconditional|unconditional generation~No prompt or label guides it. Useful for exploration and for synthetic training data.'] },
              { c: 'Case study', q: 'State one kind of work Visionary Studios wants generated images for.', a: [
                '1 Advertising|advertising campaigns|ads|adverts|advertisements|advertising images|marketing|campaigns',
                '2 Concept art|concept',
                '3 Branded assets|branding|brand assets|brand|logos|branded content',
                '5 Digital media|media|digital content~The third product named alongside advertising images and concept art.'] },
              { c: 'Case study', q: 'State one term from the diffusion process.', a: [
                '1 Denoising|denoise|removing noise|noise removal|denoiser',
                '2 Noise injection|noise|adding noise|random noise|gaussian noise|inject noise',
                '3 Steps|iterations|sampling steps|denoising steps|iterative|sampling|timesteps',
                '3 CNN|convolutional neural network|convolutional network|cnn denoiser',
                '4 Training data|dataset|training',
                '5 DDPM|denoising diffusion probabilistic model|denoising diffusion probabilistic models~Add noise during training, then learn to reverse it one step at a time.'] },
              { c: 'Case study', q: 'State one ethical concern raised in the case study.', a: [
                '1 Intellectual property|copyright|ip|ownership|copying artists|artists rights|plagiarism|copyright infringement',
                '2 Bias|biased images|stereotypes|representation|bias mitigation|fairness|stereotyping',
                '4 Dataset curation|licensing|training data|consent|data sources|licensed data|where the data came from',
                '5 Transparency|ai disclosure|disclosure|labelling ai images|labeling|telling clients|honesty|trust~Telling clients and audiences when an image is AI-generated.'] },
              { c: 'Case study', q: 'State one way to reduce the computational cost of diffusion.', a: [
                '1 Fewer sampling steps|fewer steps|less steps|reduce steps|fewer denoising steps|fewer iterations|less iterations',
                '2 Fine-tune a pre-trained model|fine-tuning|fine tuning|pre-trained model|pretrained model|use a pretrained model|transfer learning|finetune',
                '2 GPUs|gpu|hardware acceleration|better hardware|faster hardware',
                '3 Cloud GPUs|cloud|cloud computing|rent gpus',
                '4 Batch processing|batching|batches|batch',
                '4 Optimized samplers|better sampler|optimised samplers|sampler|faster sampler',
                '5 Compressed representations|latent space|lower resolution|latent diffusion|compression|compressed|upscaling|latent|smaller images~Denoise a small representation, then upscale the result.'] },
              { c: 'Case study', q: 'State one input that can guide (condition) an image model.', a: [
                '1 Text prompt|prompt|text|prompts|description|text description|words',
                '2 Reference image|image|photo|picture|existing image',
                '3 Sketch|drawing|outline|sketches',
                '3 Class label|label|category|class|labels',
                '5 Segmentation map|segmentation|mask|segmentation maps~A map marking which region should become which kind of object.'] },
              { c: 'Case study', q: 'State one way to judge the quality of generated images.', a: [
                '1 Human review|art directors|human judgement|people|review by humans|human evaluation|expert review|art director|human',
                '2 Photorealism|realism|resolution|detail|sharpness|how realistic',
                '3 Prompt alignment|matches the prompt|prompt match|alignment|accuracy to prompt|how well it matches the prompt|relevance',
                '4 Style consistency|style adherence|consistency|character consistency|brand consistency|stylistic coherence|coherence|style',
                '5 Many generations|multiple generations|repeatability|checking many outputs|across many images|reliability|many outputs~Judge the model on a batch, not on one lucky image.'] }
            ]
          }
        ]
      }
    ]
  }]);
})(typeof window !== 'undefined' ? window : globalThis);
