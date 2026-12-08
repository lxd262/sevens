/* Computer Science (Java): prompts by topic, in teaching order.
   Terms follow Lewis and Loftus, Java Software Solutions (chapter numbers in "c").
   Answer format: "<tier>[+] Display|alias|alias~note"
   tier 1 Common (10) · 2 Solid (30) · 3 Sharp (60) · 4 Rare (85) · 5 The 7 (100, exactly one per prompt)
   "+" marks an answer beyond this course. x: [...] lists tempting wrong answers with a one-line reason.
   exact: true keeps symbols when matching (operators, code). See README.md. */
(function (root) {
  root.SEVENS_COURSES = (root.SEVENS_COURSES || []).concat([{
    id: 'cs',
    title: 'Computer Science (Java)',
    unitWord: 'topic',
    beyond: 'Beyond this course',
    intro: 'Pick the topic your teacher names. Topics follow the order of the course.',
    groups: [
      {
        title: 'Fall · From a first program to loops',
        units: [
          {
            id: 'cs-computers', code: 'Ch 1', title: 'Computers and binary',
            covers: 'Hardware, software, binary, your first Java program',
            prompts: [
              { c: 'Ch 1', q: 'State one part of the CPU.', a: [
                '1 Control unit|cu|control',
                '2 Arithmetic logic unit (ALU)|arithmetic/logic unit|arithmetic and logic unit',
                '5 Registers|register~Tiny, very fast storage inside the CPU for the values in use right now.'],
                x: ['RAM|memory|main memory~RAM works with the CPU, but it is a separate part.'] },
              { c: 'Ch 1', q: 'State one step of the fetch–decode–execute cycle.', a: [
                '1 Fetch',
                '2 Execute|run',
                '5 Decode~The control unit works out what the fetched instruction means.'] },
              { c: 'Ch 1', q: 'State one input device.', a: [
                '1 Keyboard', '1 Mouse',
                '2 Microphone|mic',
                '2 Touchscreen|touch screen',
                '2 Webcam|camera',
                '3 Trackpad|touchpad',
                '3 Scanner|barcode scanner|qr scanner',
                '3 Game controller|controller|joystick|gamepad',
                '5 Sensor|sensors|thermometer|motion sensor|fingerprint reader|gps~A device can take input from the world without a person typing.'],
                x: ['Monitor|screen|speaker|speakers|printer|headphones|display~That is an output device.'] },
              { c: 'Ch 1', q: 'State one example of system software.', a: [
                '1 Operating system|os|windows|macos|linux|android|ios|chromeos',
                '3 Device driver|driver|drivers|device drivers',
                '4 Utility software|utilities|antivirus|utility|file manager|disk cleanup',
                '4 Firmware|bios',
                '5 Compiler|language translator|interpreter|translator|java compiler~It translates your source code, so it serves other programs.'],
                x: ['Word|chrome|browser|google docs|game|games|spotify|zoom|safari~That is application software: it does a task for the user.'] },
              { c: 'Ch 1', q: 'State one power of 2 that is less than 1,000.', a: [
                '1 2|two', '1 4|four', '1 8|eight', '1 16|sixteen', '2 32|thirty-two', '2 64|sixty-four',
                '3 128', '3 256', '4 512',
                '5 1|one|2^0~2⁰ = 1. The pattern starts at 1, not at 2.'],
                x: ['1024~1,024 is a power of 2, but it is not less than 1,000.', '0~No power of 2 equals 0.'] },
              { c: 'Ch 1', q: 'State one reserved word you would see in a first Java program such as `Welcome.java`.', a: [
                '1 public', '1 class', '3 static',
                '5 void~The return type of main: it hands nothing back.'],
                x: ['main~main is an identifier, not a reserved word.', 'String|System|println|out|args~That is an identifier from the Java library, not a reserved word.'] },
              { c: 'Ch 1', q: 'State one kind of programming error.', a: [
                '1 Compile-time error|syntax error|syntax|compile error|compiler error|compile time|compile-time',
                '2 Run-time error|runtime error|runtime|run time|run-time|exception|crash',
                '5 Logical error|logic error|logic|logical|bug~The program runs and gives the wrong answer. Nothing warns you.'] },
              { c: 'Ch 1', q: 'State one unit of storage capacity.', a: [
                '1 Bit|bits', '1 Byte|bytes', '1 Gigabyte|gb|gigabytes',
                '2 Kilobyte|kb|kilobytes', '2 Megabyte|mb|megabytes',
                '3 Terabyte|tb|terabytes',
                '5 Petabyte|pb|petabytes~1,024 terabytes.'] }
            ]
          },
          {
            id: 'cs-variables', code: 'Ch 2', title: 'Variables, types and arithmetic',
            covers: 'Primitive types, operators, casting, reading input with Scanner',
            prompts: [
              { c: 'Ch 2', q: 'State one primitive data type in Java.', a: [
                '1 int|integer', '1 double', '2 boolean|bool', '2 char|character', '3 long', '3 float', '4 byte',
                '5 short~16 bits: −32,768 to 32,767.'],
                x: ['String~String is a class, not a primitive type.'] },
              { c: 'Ch 2', exact: true, q: 'State one arithmetic operator in Java.', a: [
                '1 +|plus|addition|add',
                '1 -|minus|subtraction|subtract',
                '1 *|times|multiplication|multiply',
                '2 /|divide|division',
                '5 %|remainder|mod|modulus|modulo~The remainder operator: 17 % 5 is 2.'],
                x: ['=~= is the assignment operator.', '^~Java has no power operator. Use Math.pow.'] },
              { c: 'Ch 2', q: 'State one Scanner method that reads input.', a: [
                '1 nextInt|next int',
                '2 nextLine|next line',
                '2 nextDouble|next double',
                '3 next',
                '5 nextBoolean|next boolean~Reads the word true or false.'] },
              { c: 'Ch 2', exact: true, q: 'State one increment, decrement or shortcut assignment operator.', a: [
                '1 ++|increment|plus plus',
                '2 +=|plus equals',
                '3 --|decrement|minus minus',
                '3 -=|minus equals',
                '4 *=|times equals',
                '4 /=|divide equals',
                '5 %=|mod equals|remainder equals~total %= 10 keeps only the last digit of total.'],
                x: ['=~= is plain assignment.'] },
              { c: 'Ch 2', q: 'State one of the ways Java converts a value from one type to another.', a: [
                '1 Casting|cast|type cast|typecast|type casting',
                '3 Assignment conversion|assignment|assigning',
                '4 Widening conversion|widening|narrowing|narrowing conversion',
                '5 Promotion|arithmetic promotion|promote~Automatic, inside an expression: in 5 / 2.0 the 5 is promoted to 5.0.'] },
              { c: 'Ch 2', q: 'State one Java type that can store the value 12.', a: [
                '1 int|integer', '2 double', '3 long', '3 float', '4 short', '4 char|character',
                '5 byte~The smallest whole-number type: −128 to 127, so 12 fits.'],
                x: ['boolean|bool~A boolean holds only true or false.', 'String~A String can hold the characters "12", but that is text, not the number 12.'] },
              { c: 'Ch 2', exact: true, q: 'State one punctuation symbol that Java code depends on.', a: [
                '1 ;|semicolon|semi colon|semicolons',
                '1 { }|{|}|braces|curly braces|curly brackets|brace',
                '2 ( )|(|)|parentheses|parenthesis|round brackets',
                '2 " "|"|quotes|quotation marks|double quotes|speech marks',
                '3 ,|comma|commas',
                '4 [ ]|[|]|square brackets|brackets',
                '5 .|dot|period|full stop~The dot operator: it reaches inside an object or a class, as in System.out.'] },
              { c: 'Ch 2', q: 'State one thing that appears in the declaration `int total = 5;`.', a: [
                '1 Type|int|data type|the type',
                '1 Name|total|identifier|variable name|variable',
                '2 Value|5|initial value|literal|the value',
                '3 Assignment operator|=|equals|equals sign|assignment',
                '5 Semicolon|;|semi colon~It ends the statement. Leave it out and the code will not compile.'] }
            ]
          },
          {
            id: 'cs-output', code: 'Ch 2–3', title: 'Output, constants and the Math class',
            covers: 'println and printf, escape sequences, final, Math methods, rounding',
            prompts: [
              { c: 'Ch 2', q: 'State one method that prints to the console.', a: [
                '1 println|system.out.println|print line',
                '2 print|system.out.print',
                '5 printf|system.out.printf|format|print formatted~Prints to a pattern, such as two decimal places.'] },
              { c: 'Ch 3', exact: true, q: 'State one printf format specifier.', a: [
                '1 %d', '1 %f', '2 %s',
                '2 %.2f|%.1f|%.3f|%.0f',
                '4 %c', '4 %b',
                '4 %,d|%,.2f|%8.2f|%10s|%5d|%-10s',
                '5 %n~A new line inside a format string.'],
                x: ['\\n~\\n is an escape sequence. The format specifier for a new line is %n.'] },
              { c: 'Ch 3', q: 'State one method of the Math class.', a: [
                '1 sqrt|math.sqrt|square root',
                '1 pow|math.pow|power',
                '1 random|math.random',
                '2 round|math.round',
                '2 abs|math.abs|absolute value',
                '3 floor|math.floor',
                '4 max|math.max', '4 min|math.min',
                '4+ sin|cos|tan|math.sin|math.cos|log|exp',
                '5 ceil|math.ceil|ceiling~Rounds up to the next whole number: Math.ceil(2.1) is 3.0.'],
                x: ['PI|math.pi~Math.PI is a constant, not a method: no parentheses.'] },
              { c: 'Ch 2', exact: true, q: 'State one escape sequence.', a: [
                '1 \\n|newline|new line',
                '2 \\t|tab',
                '3 \\"|double quote|quote|quotation mark',
                '4 \\\'|single quote|apostrophe',
                '5 \\\\|backslash~To print one backslash you type two.'],
                x: ['%n|%d|%f|%s~That is a printf format specifier, not an escape sequence.', '/n|/t~Escape sequences use a backslash: \\n.'] },
              { c: 'Ch 3', q: 'State one way to turn a double such as 2.6 into a whole number.', a: [
                '1 Cast to int|cast|(int)|casting|int cast|type cast',
                '2 Math.round|round|rounding',
                '3 Math.floor|floor',
                '5 Math.ceil|ceil|ceiling|round up~Rounds up: 2.6 becomes 3.0, and so does 2.1.'] },
              { c: 'Ch 2', q: 'State one reason to use a named constant (`final`) instead of a bare number.', a: [
                '1 Readability|readable|easier to read|meaning|explains the number|gives it a name|no magic numbers|clearer|clarity|easier to understand|understandable',
                '2 Change it in one place|easy to change|easier to update|update once|maintenance|one place|easier to change|change once|maintainability|easy to update',
                '5 It cannot be changed by accident|cannot change|cant be changed|prevents accidental change|protection|prevents changes|safety|compiler error|prevents bugs|cannot be reassigned|unchangeable|prevents mistakes~Try to assign to a final variable and the compiler stops you.'] },
              { c: 'Ch 3', q: 'State one part of the format specifier `%8.2f`.', a: [
                '1 Precision|decimal places|.2|number of decimal places|2 decimal places|decimals',
                '2 Conversion character|f|type|conversion|the letter|data type|float',
                '2 Percent sign|%|percent',
                '4 Flag|flags',
                '5 Width|8|field width|minimum width|total width~The 8: the least number of characters to print, padded with spaces.'] },
              { c: 'Ch 2', q: 'State one feature of the constant declaration `final double TAX_RATE = 0.07;`.', a: [
                '1 final|the final keyword|final modifier',
                '2 Capital letters|uppercase|all caps|uppercase name|capitals|upper case',
                '3 A type|type|double|data type',
                '4 A value given once|value|initial value|assigned once|0.07|initialized',
                '5 Underscores between words|underscore|underscores|_|snake case~TAX_RATE: with no lower case, underscores mark where the words join.'] }
            ]
          },
          {
            id: 'cs-objects', code: 'Ch 3', title: 'Using objects',
            covers: 'String, Random and Scanner objects, references, aliases, wrapper classes',
            prompts: [
              { c: 'Ch 3', q: 'State one method of the String class.', a: [
                '1 length', '1 charAt|char at', '1 substring', '2 equals',
                '2 toUpperCase|to upper case|uppercase', '2 toLowerCase|to lower case|lowercase',
                '3 indexOf|index of', '3 equalsIgnoreCase|equals ignore case',
                '4 concat', '4 replace', '4 contains', '4 trim|isempty|startswith|endswith',
                '5 compareTo|compare to~Compares alphabetically and returns a negative, zero or positive int.'] },
              { c: 'Ch 3', q: 'State one class from the Java standard class library.', a: [
                '1 String', '1 Scanner', '2 Random', '2 Math', '3 System', '3 Integer', '4 Double',
                '4 ArrayList', '4 Character',
                '5 Object~Every class in Java is built on Object.'],
                x: ['int|char~That is a primitive type, not a class.'] },
              { c: 'Ch 3', q: 'State one wrapper class.', a: [
                '1 Integer', '1 Double', '3 Boolean', '3 Character', '4 Long', '4 Float', '4 Short',
                '5 Byte~Wraps the smallest whole-number primitive.'],
                x: ['String~String is a class already. It does not wrap a primitive.', 'int|char~That is the primitive. Its wrapper class is spelled out and starts with a capital.'] },
              { c: 'Ch 3', q: 'State one method of the Random class.', a: [
                '1 nextInt|next int',
                '3 nextDouble|next double',
                '4 nextLong|nextfloat|next long|next float',
                '5 nextBoolean|next boolean~A coin flip: true or false, each half the time.'] },
              { c: 'Ch 3', q: 'State one method that compares two strings.', a: [
                '1 equals|.equals',
                '2 equalsIgnoreCase|equals ignore case',
                '5 compareTo|compare to|comparetoignorecase~Tells you which string comes first alphabetically.'],
                x: ['==|=|double equals~== asks whether two references point to the same object. It does not compare the characters.'] },
              { c: 'Ch 3', q: 'State one word used to talk about objects and references.', a: [
                '1 Object|objects', '1 Class|classes', '1 Method|methods',
                '2 Constructor|constructors',
                '2 Reference|references|address',
                '3 new|new operator|instantiation|instantiate',
                '3 Instance|instances',
                '3 null|null reference',
                '4 Immutable|immutability',
                '4 Garbage|garbage collection',
                '5 Alias|aliases~Two references to the same object. Change it through one and the other sees it.'] },
              { c: 'Ch 3', q: 'State one thing you look up in the API before you call a method.', a: [
                '1 Method name|name|the name',
                '2 Parameters|arguments|parameter list|parameter types|what to pass in|inputs|parameter',
                '3 Return type|what it returns|return value|returns|return',
                '5 The class it belongs to|class|object|which class|which object|package|import|static or not~It decides how you call it: on an object such as name.length(), or on the class such as Math.sqrt(9).'] },
              { c: 'Ch 3', q: 'State one valid index of the String `"Java"`.', a: [
                '1 1|one', '1 2|two', '3 0|zero|first',
                '5 3|three|last|length - 1~The last index is length() − 1.'],
                x: ['4|four|length~"Java" has length 4, so its last index is 3.', '-1|5~That index is out of range: valid indexes are 0 to 3.'] }
            ]
          },
          {
            id: 'cs-classes', code: 'Ch 4', title: 'Writing classes',
            covers: 'Fields, constructors, accessors and mutators, encapsulation',
            prompts: [
              { c: 'Ch 4', q: 'State one thing you write inside a class.', a: [
                '1 Instance data (fields)|instance variables|variables|field|attributes|data|instance variable',
                '1 Constructor|constructors',
                '1 Methods|method',
                '4 Comments|comment|documentation',
                '5 Constants|constant|final variables|static final~Values shared by every object, such as a final number of LANES.'] },
              { c: 'Ch 4', q: 'State one visibility modifier.', a: [
                '1 public', '1 private',
                '5 protected~Visible to subclasses as well. You meet it with inheritance.'],
                x: ['static|final|void~That is a modifier or a return type, but it does not control visibility.'] },
              { c: 'Ch 4', q: 'State one kind of method you write in a class.', a: [
                '1 Accessor (getter)|get method|getters|accessors',
                '1 Mutator (setter)|set method|setters|mutators',
                '2 Constructor|constructors',
                '3 toString|to string',
                '4 Static method|static|main|main method',
                '5 Helper method|helper|private method|support method|private helper~A private method that the public methods call to share work.'] },
              { c: 'Ch 4', q: 'State one part of a method header.', a: [
                '1 Return type|return|void',
                '1 Method name|name|identifier',
                '2 Parameter list|parameters|parameter|params|formal parameters',
                '3 Visibility modifier|public|private|visibility|modifier|access modifier',
                '5 static~Present only when the method belongs to the class, not to each object.'] },
              { c: 'Ch 4', q: 'State one way a constructor differs from other methods.', a: [
                '1 Same name as the class|same name|name matches the class|named after the class|class name|name',
                '2 No return type|no return|doesnt return|no void|has no return type|does not return anything|return type',
                '5 Called with new|runs when an object is created|new|called automatically|called when object is created|runs once|called once|creates the object|sets up the fields|initializes fields|initialises the object~It runs once, at the moment new creates the object.'] },
              { c: 'Ch 4', q: 'State one default value a field has before the constructor sets it.', a: [
                '1 0|zero', '2 0.0|zero point zero', '3 false',
                '5 null~The default for every object reference, including a String.'] },
              { c: 'Ch 4', q: 'State one reserved word you use when you write or use a class.', a: [
                '1 class', '1 public', '1 private', '2 new', '2 return', '2 void', '3 static', '4 final', '4 null',
                '5 this~Refers to the object whose method is running.'] },
              { c: 'Ch 4', q: 'State one benefit of making fields private.', a: [
                '1 Outside code cannot change them directly|protection|protects the data|cannot be changed from outside|prevents direct access|data hiding|hides data|security|safe',
                '2 Changes go through methods that can check them|validation|validate|control|mutators can check values|setters can check|control changes|prevents invalid values|invalid values',
                '5 The inside can change without breaking other classes|can change implementation|flexibility|easier to change later|maintainability|hide implementation|implementation can change~Other classes only use the methods, so they do not care how the data is stored.'] }
            ]
          },
          {
            id: 'cs-methods', code: 'Ch 4 · Ch 7', title: 'Methods in depth',
            covers: 'Parameters, scope, static members, overloading, helper methods, testing',
            prompts: [
              { c: 'Ch 4', q: 'State one kind of variable, named by where it is declared.', a: [
                '1 Local variable|local|locals|local variables',
                '2 Parameter|formal parameter|parameters|argument',
                '2 Instance variable (field)|instance|fields|instance data|instance variables|attribute',
                '5 Static variable|static|class variable|class variables|static field|static variables~One copy shared by every object of the class, such as a count.'] },
              { c: 'Ch 7', q: 'State one thing that can differ between two overloaded methods.', a: [
                '1 Number of parameters|number|how many parameters|parameter count|amount of parameters|count',
                '2 Types of the parameters|types|type|parameter types|data types|parameter type',
                '5 Order of the parameters|order|parameter order|sequence~(int, String) and (String, int) are different signatures.'],
                x: ['Return type|return~The return type is not part of the signature, so it cannot tell two overloads apart.', 'Name|method name|parameter names|names~Overloaded methods share a name, and parameter names do not count.'] },
              { c: 'Ch 7', q: 'State one static method you have called or written.', a: [
                '1 Math.sqrt|sqrt', '1 Math.pow|pow', '1 Math.random|random',
                '2 Math.round|round', '2 Math.abs|abs',
                '3 Math.floor|floor|math.ceil|ceil|math.max|max|math.min|min',
                '3 Integer.parseInt|parseint|parse int',
                '4 getCount|get count|double.parsedouble|parsedouble|string.valueof',
                '5 main|main method|public static void main~The first static method you ever wrote. It runs before any object exists.'] },
              { c: 'Ch 4', q: 'State one return type a method can have.', a: [
                '1 void', '1 int|integer', '2 double', '2 boolean', '2 String',
                '4 char|long|float',
                '4 An array|array|int array',
                '5 A class type|object|class|an object|player|account|die|robot|scanner|random~A method can return a whole object, such as getWinner() returning a Player.'] },
              { c: 'Ch 7', q: 'State one reason to split a long method into helper methods.', a: [
                '1 Easier to read|readability|readable|shorter|clearer|organized|organised|cleaner|easier to understand|simpler',
                '2 No repeated code|reuse|reusable|avoid repetition|less repetition|code reuse|reusability|dont repeat yourself|avoid duplication|less duplicated code',
                '3 Easier to test|testing|test each part|test',
                '4 Easier to fix or change|debugging|easier to debug|maintenance|easier to change|easier to fix|easier to maintain|debug',
                '5 Hides the detail|abstraction|decomposition|hide details|each method does one job|one job|breaks the problem down|break down the problem~The caller reads monthEnd() and does not need to know how the fee is charged.'] },
              { c: 'Ch 4', q: 'State one part of the method call `acct.withdraw(50)`.', a: [
                '1 Method name|withdraw|name|method',
                '1 Argument|50|actual parameter|arguments|parameter|the value passed in',
                '2 Object reference|acct|object|the object|reference|variable',
                '4 Parentheses|brackets|()',
                '5 Dot operator|dot|.|period|the dot~It says: run this method on that object.'] },
              { c: 'Ch 7', q: 'State one kind of value worth testing on a method such as `withdraw(amount)`.', a: [
                '1 A typical value|typical|normal|normal value|valid value|average|middle|regular|valid|positive',
                '2 Zero|0',
                '2 A negative value|negative|negative number|negatives|below zero',
                '3 Exactly at the limit|boundary|at the limit|the limit|limit|exact balance|edge case|edge|boundary value|equal to the balance',
                '4 Just below the limit|just below|one less|just under',
                '4 Just above the limit|just above|one more|over the limit|just over|more than the balance|above the limit|too much',
                '5 A very large value|very large|huge|extreme|large|max|maximum|extreme value|big number|largest~Far outside the normal range, to see what the method does at the extreme.'] },
              { c: 'Ch 4', q: 'State one way a method can pass on or record its result.', a: [
                '1 Return a value|return|return statement|returning',
                '2 Print it|print|println|output|system.out.println|printing',
                '4 Change the object passed in|modify the parameter object|change an object parameter|change the argument object',
                '5 Change a field|change instance data|update a field|modify the object|change state|set a field|update instance variable|side effect~A mutator such as deposit() returns nothing, yet the balance is different afterwards.'] }
            ]
          },
          {
            id: 'cs-decisions', code: 'Ch 5', title: 'Decisions',
            covers: 'Boolean expressions, if, if-else, else-if chains, testing at a limit',
            prompts: [
              { c: 'Ch 5', exact: true, q: 'State one relational or equality operator.', a: [
                '1 >|greater than',
                '1 <|less than',
                '1 ==|equal to|equals|double equals|is equal to',
                '3 !=|not equal|not equal to|not equals',
                '3 >=|greater than or equal|greater than or equal to|at least',
                '5 <=|less than or equal|less than or equal to|at most~True when the left side is smaller or the same.'],
                x: ['=~A single = assigns a value. Use == to compare.', '=>|=<~Java writes the = second: >= and <=.'] },
              { c: 'Ch 5', exact: true, q: 'State one logical operator.', a: [
                '1 &&|and|logical and',
                { t: 2, d: '||', al: ['or', 'logical or'] },
                { t: 5, d: '!', al: ['not', 'logical not'], n: 'Flips a boolean: !isOver() is true while the game is still going.' }],
                x: ['==|!=~That is an equality operator. It compares two values.'] },
              { c: 'Ch 5', q: 'State one form of conditional statement.', a: [
                '1 if|if statement',
                '2 if-else|if else|else|if-else statement',
                '3 Nested if|nested',
                '4+ switch|switch statement',
                '4+ Conditional operator|ternary|?:|ternary operator',
                '5 else-if chain|else if|else-if|if else if|if-else-if|else if ladder|else if chain~Tests conditions in order and runs the first one that is true.'] },
              { c: 'Ch 5', q: 'State one method that returns a boolean.', a: [
                '1 equals',
                '2 equalsIgnoreCase|equals ignore case',
                '3 isOver|is over|isvalid|is valid|iswinner|haswon',
                '3 contains|isempty|is empty',
                '4 nextBoolean|next boolean|hasnext|hasnextint|has next',
                '5 startsWith|starts with|endswith|ends with~"Newark".startsWith("New") is true.'] },
              { c: 'Ch 5', q: 'State one common bug in an if statement.', a: [
                '1 Using = instead of ==|= instead of ==|single equals|one equals|assignment instead of comparison|= vs ==|using =|wrong equals',
                '2 Missing braces|no braces|braces|forgot braces|missing curly braces|no curly braces|forgetting braces',
                '2 Comparing strings with ==|== on strings|== for strings|string ==|using == for strings|== instead of equals',
                '3 Semicolon after the condition|semicolon|extra semicolon|semicolon after if|stray semicolon',
                '3 Wrong boundary|off by one|boundary|wrong operator|off-by-one|wrong comparison',
                '5 Conditions in the wrong order|wrong order|order of conditions|order|else if order|checking the wider condition first|order of else ifs~In an else-if chain the first true condition wins, so test the narrowest first.'] },
              { c: 'Ch 5', q: 'State one value worth testing for the rule `score >= 50`.', a: [
                '1 50|exactly 50|the limit|at the limit|boundary|exactly at the limit',
                '2 49|just below|one below|just under',
                '3 51|just above|one above',
                '4 0|zero',
                '4 100|a high score|maximum|max|75|80|90|60|70',
                '5 A negative score|negative|-1|negative number|below zero|-5|-10|-50~An input that should never happen is exactly the one to test.'] },
              { c: 'Ch 5', q: 'State one reserved word used in decisions and Boolean logic.', a: [
                '1 if', '1 else', '2 true', '2 false',
                '4+ switch|case|default|break',
                '5 boolean~The type itself: a variable that holds true or false.'] },
              { c: 'Ch 5', q: 'State one part of an if-else statement.', a: [
                '1 Condition|boolean expression|boolean condition|test|the condition',
                '2 if block|body|if body|true branch|then block|block|if branch|statement',
                '3 else block|else|else branch|false branch|else body|else clause',
                '4 Parentheses|()|round brackets',
                '5 Braces|curly braces|{ }|{}|brackets~They group several statements into one block. Without them only the next statement belongs to the if.'] }
            ]
          },
          {
            id: 'cs-loops', code: 'Ch 5–6', title: 'Loops',
            covers: 'while, for, nested loops, trace tables, loop patterns',
            prompts: [
              { c: 'Ch 6', q: 'State one loop statement in Java.', a: [
                '1 while|while loop',
                '1 for|for loop',
                '3 do-while|do while|do|do-while loop',
                '5 for-each|for each|enhanced for|foreach|enhanced for loop~Visits every element of an array or a list with no counter.'] },
              { c: 'Ch 6', q: 'State one of the three parts of a for loop header.', a: [
                '1 Initialization|initialisation|int i = 0|start|starting value|initial value|declare the counter|initialize|declaration|counter',
                '2 Condition|boolean condition|i < n|test|stopping condition|loop condition|boolean expression|check',
                '5 Increment|update|i++|step|increase|change|counter update|incrementing~Runs after every pass through the body, just before the condition is checked again.'] },
              { c: 'Ch 5', q: 'State one common loop bug.', a: [
                '1 Infinite loop|infinite|never ends|never stops|loop forever|endless loop',
                '1 Off-by-one error|off by one|off-by-one|one too many|one too few|< vs <=|runs one extra time|<= instead of <',
                '3 Forgetting to update the counter|no update|forgot i++|counter never changes|forgot to increment|missing increment|not updating|forgetting to increment|no increment',
                '3 Wrong condition|condition|wrong boolean|wrong test|wrong comparison',
                '4 Semicolon after the header|semicolon|extra semicolon|stray semicolon',
                '4 Updating the wrong variable|wrong variable|changing the counter inside the loop',
                '5 Wrong starting value|starting value|wrong start|start at 1 instead of 0|initial value|uninitialized|not initialized|wrong initial value|start value~A total that starts at 1, or a count that starts in the wrong place.'] },
              { c: 'Ch 6', q: 'State one loop pattern.', a: [
                '1 Counter|count|counting|counter loop|counted loop',
                '2 Running total|sum|total|accumulator|accumulate|summing',
                '3 Sentinel|sentinel loop|sentinel value',
                '3 Validation|validation loop|input validation|validate',
                '3 Nested loops|nested|nested loop',
                '4 Find (flag)|search|found|linear search',
                '5 Best so far|max|min|maximum|minimum|highest|largest|smallest|longest|shortest|best|find the max|lowest~Keep the best value seen, and replace it when a better one comes along.'] },
              { c: 'Ch 5', q: 'State one column you would put in a trace table for a loop.', a: [
                '1 The loop counter|counter|i|loop variable|variable|variables|count|index',
                '2 The condition|condition|true or false|test|boolean|condition result',
                '2 Output|printed output|what is printed|print|console',
                '3 Other variables|total|sum|other variable|running total|each variable',
                '5 Pass number|iteration|line number|step|pass|iteration number|line|round|loop number~Numbering the passes lets you say exactly where a value changed.'] },
              { c: 'Ch 5', q: 'State one thing that makes a loop stop.', a: [
                '1 The condition becomes false|condition false|condition is false|condition|false|condition fails|when the condition is false|boolean becomes false',
                '2 break|break statement',
                '3 return|return statement|returning',
                '4 System.exit|exit|closing the program|program ends|stop button',
                '5 An exception|exception|crash|error|runtime error|run-time error|the program crashes~A run-time error ends the loop, and the program with it.'] },
              { c: 'Ch 6', exact: true, q: 'State one way to write “add 1 to count”.', a: [
                '1 count++',
                '2 count = count + 1|count = 1 + count',
                '2 count += 1',
                '5 ++count~Prefix increment. As a statement on its own it does the same as count++.'],
                x: ['count + 1~That works out a value but never stores it. count does not change.', 'count =+ 1~=+ assigns positive 1. The operator is +=.'] },
              { c: 'Ch 6', q: 'State one value printed by `for (int i = 0; i < 4; i++) System.out.println(i);`.', a: [
                '1 1|one', '1 2|two', '3 0|zero',
                '5 3|three~The last value: the loop stops when i reaches 4.'],
                x: ['4|four~When i is 4 the condition i < 4 is false, so the body does not run.'] }
            ]
          }
        ]
      },
      {
        title: 'Spring · Arrays to exceptions',
        units: [
          {
            id: 'cs-arrays', code: 'Ch 8', title: 'Arrays',
            covers: 'Creating, indexing and traversing arrays; array algorithms',
            prompts: [
              { c: 'Ch 8', q: 'State one array algorithm.', a: [
                '1 Total|sum|add up|adding',
                '1 Highest|max|maximum|largest|find the highest|biggest|find max',
                '1 Average|mean',
                '2 Lowest|min|minimum|smallest|find min',
                '2 Count|counting|count above|count matches',
                '2 Print all|traverse|traversal|print|printing|print every element',
                '3 Linear search|search|find|indexof|sequential search',
                '4 Reverse|swap|shift|copy',
                '5 Selection sort|sort|sorting|selection|bubble sort~Find the smallest remaining element and swap it into place, again and again.'] },
              { c: 'Ch 8', q: 'State one default value in a newly created array.', a: [
                '1 0|zero', '2 0.0', '3 false',
                '5 null~Every slot of a new String[] or Player[] holds null until you fill it.'] },
              { c: 'Ch 8', q: 'State one piece of syntax you use with arrays.', a: [
                '1 Square brackets|[]|[ ]|brackets|[|]',
                '1 Index|[i]|subscript|indexes|indices|[0]',
                '2 new|new int[5]|new operator',
                '2 length|.length|arr.length',
                '4 for-each|for each|enhanced for|for loop',
                '5 Initializer list|{}|{ }|initialiser list|braces|curly braces|{1, 2, 3}|initializer|initialization list~Creates and fills in one step: int[] a = {4, 8, 15};'] },
              { c: 'Ch 8', q: 'State one valid index for an array created with `new int[5]`.', a: [
                '1 1|one', '1 2|two', '1 3|three',
                '3 0|zero|first',
                '5 4|four|last|length - 1~The last index is always length − 1.'],
                x: ['5|five|length~Index 5 is out of bounds. Five elements use indexes 0 to 4.', '-1|6|7|10~That index is out of bounds: valid indexes are 0 to 4.'] },
              { c: 'Ch 8', q: 'State one common error when working with arrays.', a: [
                '1 ArrayIndexOutOfBoundsException|index out of bounds|out of bounds|array index out of bounds|out of range|going past the end|index out of range|indexoutofbounds',
                '2 Off-by-one error|off by one|off-by-one|<= instead of <|i <= length|starting at 1',
                '3 NullPointerException|null pointer|null|null element|null elements|npe',
                '4 Forgetting new|not creating the array|forgot new|uninitialized array|array not created|no new',
                '4 Wrong type|type mismatch|mixing types',
                '5 Writing length() instead of length|length()|length with parentheses|.length()|using size|size()|length vs length()~An array’s length is a field, so it takes no parentheses. A String’s length() is a method.'] },
              { c: 'Ch 8', q: 'State one type an array can hold.', a: [
                '1 int|integer|integers|ints',
                '1 double|doubles',
                '2 String|strings',
                '3 boolean|booleans',
                '3 char|chars|characters',
                '4 Another array|arrays|array|2d|2d array',
                '5 Objects of your own class|objects|object|player|players|class|any class|a class|player objects~A Player[] holds references to Player objects, or null.'] },
              { c: 'Ch 8', q: 'State one loop that can visit every element of an array.', a: [
                '1 for loop|for|counted for',
                '3 for-each loop|for each|foreach|enhanced for|for-each',
                '5 while loop|while|do-while|do while~It works. You manage the index yourself, which is why for is the usual choice.'] },
              { c: 'Ch 8', q: 'State one thing a linear search method can return.', a: [
                '1 The index|index|position|i|the position|index of the element',
                '3 true or false|boolean|true|false|found or not',
                '4 The element|the value|the object|element|value',
                '5 -1|minus one|negative one~The usual signal for “not found”: no valid index is negative.'] }
            ]
          },
          {
            id: 'cs-arraylist', code: 'Ch 5.6', title: 'ArrayList',
            covers: 'ArrayList methods, wrapper classes, looping and removing',
            prompts: [
              { c: 'Ch 5.6', q: 'State one ArrayList method.', a: [
                '1 add', '1 get', '1 size', '2 remove', '3 set', '4 contains', '4 indexOf|index of', '4 isEmpty|is empty',
                '5 clear~Empties the whole list in one call.'],
                x: ['length~Arrays have length. An ArrayList has size().'] },
              { c: 'Ch 5.6', q: 'State one thing an ArrayList can do that an array cannot.', a: [
                '1 Grow|resize|change size|grow in size|add more elements|expand|get bigger|dynamic size|grow automatically|add elements|increase in size',
                '2 Shrink|remove elements|remove|delete elements|get smaller|shrinks when you remove',
                '5 Insert in the middle|insert|insert at an index|add at an index|add in the middle|shift elements automatically|shifting|insert anywhere~add(1, x) slides the later elements along for you.'] },
              { c: 'Ch 5.6', q: 'State one wrapper class you could put inside the angle brackets of an ArrayList.', a: [
                '1 Integer', '2 Double', '3 Boolean', '4 Long|float|short|byte',
                '5 Character~ArrayList<Character> holds chars.'],
                x: ['int|char~A primitive cannot go in the angle brackets. Use its wrapper class.', 'String~String works in the brackets, but it is not a wrapper class.'] },
              { c: 'Ch 5.6', q: 'State one term for how an ArrayList stores primitive values.', a: [
                '1 Wrapper class|wrapper|wrapper classes|wrapping',
                '2 Autoboxing|auto boxing|boxing|auto-boxing',
                '5 Unboxing|auto-unboxing|auto unboxing~The reverse trip: an Integer turned back into an int when you get it out.'] },
              { c: 'Ch 5.6', q: 'State one way to loop through an ArrayList.', a: [
                '1 for loop with an index|for|for loop|index loop|for with get|counted for|for i',
                '2 for-each loop|for each|foreach|enhanced for|for-each',
                '4 while loop|while',
                '5 Backwards for loop|backwards|reverse|from the end|loop backwards|reverse for loop|backward|counting down~The safe way to remove items as you go: nothing you still need to visit shifts.'] },
              { c: 'Ch 5.6', q: 'State one type you could write inside `ArrayList< >`.', a: [
                '1 String', '1 Integer', '2 Double',
                '3 Your own class|song|item|player|a class|object|class|enemy|ticket|objects',
                '4 Boolean',
                '5 Character~Capital C, spelled out.'],
                x: ['int|char~That is a primitive. The angle brackets need a class, such as Integer.'] },
              { c: 'Ch 5.6', q: 'State one common error when working with an ArrayList.', a: [
                '1 IndexOutOfBoundsException|index out of bounds|out of bounds|out of range|index out of range',
                '2 Using length instead of size()|length|length instead of size|.length|size vs length',
                '2 Using [ ] instead of get|[]|square brackets|brackets|brackets instead of get|using brackets',
                '3 Removing while looping forwards|removing in a loop|skipping an element|remove while looping|removing while looping|skips elements|removing inside a for loop|concurrentmodificationexception|concurrent modification',
                '4 Primitive type in the angle brackets|arraylist<int>|int instead of integer|primitive|primitives',
                '4 Forgetting new|null|nullpointerexception|forgot new|null pointer|not creating the list|forgetting the import|import',
                '5 Mixing up remove(int) and remove(Object)|remove(int)|remove index or value|remove by index or value|remove overload|wrong remove~On an ArrayList<Integer>, remove(3) deletes index 3, not the value 3.'] },
              { c: 'Ch 5.6', q: 'State one thing you need in order to declare and create an ArrayList of names.', a: [
                '1 The class name ArrayList|arraylist|class name|type',
                '1 The variable name|names|variable name|name|variable',
                '2 The type parameter|<string>|string|angle brackets|element type|type parameter|generic type|<>',
                '3 new|new operator',
                '4 The constructor call|constructor|()|parentheses',
                '5 The import|import|import java.util.arraylist|java.util|import statement~Without import java.util.ArrayList; the declaration will not compile.'] }
            ]
          },
          {
            id: 'cs-inheritance', code: 'Ch 9–10', title: 'Inheritance and polymorphism',
            covers: 'extends, super, overriding, is-a and has-a, dynamic binding',
            prompts: [
              { c: 'Ch 9', q: 'State one reserved word you use with inheritance.', a: [
                '1 extends', '2 super', '3 this', '4 abstract|final', '4+ instanceof|implements',
                '5 protected~Lets a subclass reach a member that stays hidden from everyone else.'],
                x: ['inherits|inherit~Java’s word is extends.', 'override|@override~@Override is an annotation, not a reserved word.'] },
              { c: 'Ch 9', q: 'State one name for a class in an inheritance relationship.', a: [
                '1 Superclass|super class', '1 Subclass|sub class',
                '2 Parent class|parent', '2 Child class|child',
                '4 Base class|base',
                '5 Derived class|derived~Another name for a subclass: it is derived from the base class.'] },
              { c: 'Ch 9', q: 'State one method every class inherits from Object.', a: [
                '1 toString|to string', '2 equals', '4 getClass|get class',
                '5 hashCode|hash code|hash~Returns an int for the object. Hash tables use it to find things fast.'] },
              { c: 'Ch 9', q: 'State one thing a subclass can do.', a: [
                '1 Inherit methods|inherit|use the superclass methods|inherit fields|inherits|reuse methods|use parent methods|inherit methods and fields',
                '2 Add new methods|add methods|new methods|add its own methods',
                '2 Add new fields|add fields|new fields|add variables|new instance variables|add instance data',
                '3 Override a method|override|overriding|overrides|redefine a method|change a method',
                '4 Call the superclass constructor|super()|call super|super constructor|super(...)',
                '5 Call the overridden version with super.method()|super.method|call the parent version|super.takehit|super.tostring|call the superclass method~Extend the inherited behaviour instead of replacing it.'] },
              { c: 'Ch 10', q: 'State one term linked to polymorphism.', a: [
                '1 Overriding|override|method overriding',
                '2 is-a|is a|is-a relationship|inheritance',
                '3 Polymorphic reference|superclass reference|superclass variable|reference type|parent reference',
                '4 Interface|abstract class|abstract method',
                '5 Dynamic binding|late binding|dynamic|run-time binding|dynamic dispatch|runtime binding~Java picks which version of the method to run while the program is running.'],
                x: ['Overloading|overload~Overloading is settled by the compiler from the parameter list. It is not polymorphism through inheritance.'] },
              { c: 'Ch 9', q: 'State one relationship between two classes.', a: [
                '1 is-a (inheritance)|is a|extends|inherits',
                '2 has-a (aggregation)|has a|composition|contains|has',
                '5 Uses (dependency)|uses a|depends on|use|calls|uses-a~One class calls another’s methods without storing it as a field.'] },
              { c: 'Ch 9', q: 'State one thing that must match when a subclass overrides a method.', a: [
                '1 Method name|name|the name|same name',
                '2 Parameter list|parameters|signature|parameter types|number of parameters|arguments|same parameters',
                '5 Return type|return|same return type~Change it and the code will not compile.'],
                x: ['Body|code|the body|implementation~The body is the part you change.', 'Parameter names|variable names~Names of parameters are free to change. Their types and order are not.'] },
              { c: 'Ch 9', q: 'State one thing a subclass cannot use directly from its superclass.', a: [
                '1 Private fields|private variables|private instance variables|private data|private members|private',
                '3 Private methods|private helper methods|private method',
                '5 Constructors|constructor|the constructor~Constructors are not inherited. A subclass writes its own and calls super(...).'] }
            ]
          },
          {
            id: 'cs-interfaces', code: 'Ch 10 · Ch 12', title: 'Abstract classes, interfaces and recursion',
            covers: 'abstract, interface, implements, a first look at recursion',
            prompts: [
              { c: 'Ch 10', q: 'State one thing an abstract class can contain.', a: [
                '1 Abstract methods|abstract method|abstract|methods without bodies',
                '2 Concrete methods|methods with bodies|regular methods|normal methods|methods|method|concrete',
                '3 Fields|instance variables|instance data|variables|field|constants',
                '5 Constructors|constructor~You cannot write new Enemy(), but subclasses still call it through super(...).'] },
              { c: 'Ch 10', q: 'State one reserved word you use with abstract classes or interfaces.', a: [
                '1 interface', '1 implements', '2 abstract', '4 class|public|void',
                '5 extends~A subclass extends an abstract class, and one interface can extend another.'] },
              { c: 'Ch 12', q: 'State one part of a recursive method.', a: [
                '1 Base case|base|stopping case|stopping condition|base condition',
                '2 Recursive call|recursive case|the method calls itself|calls itself|recursive step|recursion|self call',
                '5 A smaller problem|smaller problem|progress toward the base case|smaller input|smaller argument|n - 1|reduce the problem|moves toward the base case|smaller version~Each call must move closer to the base case, or it never stops.'] },
              { c: 'Ch 12', q: 'Identify one problem that is often solved with recursion.', a: [
                '1 Factorial|n!|factorials',
                '2 Fibonacci|fibonacci numbers|fib|fibonacci sequence',
                '3 Sum of 1 to n|sum|sum to n|countdown|count down|power|exponent|powers',
                '4 Palindrome check|palindrome|reverse a string|reversing a string',
                '4 Towers of Hanoi|hanoi|tower of hanoi',
                '4 Maze solving|maze|fractals|fractal|tree traversal|file folders|folders',
                '5 Binary search|merge sort|quicksort|binary|mergesort~Halve the problem, then solve one half the same way.'] },
              { c: 'Ch 10', q: 'State one way an interface differs from a class.', a: [
                '1 Methods have no bodies|abstract methods|no method bodies|no bodies|methods are abstract|only method headers|no code|no implementation|only headers|just method headers',
                '2 It cannot be instantiated|cannot create objects|cant be instantiated|no objects|cannot use new|no new|cant make objects|cannot be created',
                '2 No instance variables|no fields|no instance data|no variables|only constants',
                '3 No constructors|no constructor',
                '5 A class can implement many|multiple interfaces|implement many|many interfaces|implement more than one|multiple inheritance|more than one~A class extends one superclass but can implement several interfaces.'] },
              { c: 'Ch 10', q: '`Zombie extends Enemy implements Scorable`. State one type a variable could have so that it can refer to a Zombie object.', a: [
                '1 Zombie', '2 Enemy', '4 Object',
                '5 Scorable~An interface name works as a type: Scorable s = new Zombie();'],
                x: ['Ghost|coin~A Zombie is not one of those.'] },
              { c: 'Ch 10', q: 'State one benefit of writing code against a superclass or interface type.', a: [
                '1 One loop handles every type|one loop|same code for different objects|one list|one arraylist|treat objects the same|one method works for all|same code different types|handle different objects the same way|one collection',
                '2 Easy to add new classes|add new classes|extensible|new types later|easy to extend|add new types|extend|flexibility|flexible',
                '3 Less repeated code|less code|no duplicate code|reuse|code reuse|less duplication|reusability',
                '5 Swap one implementation for another|swap implementations|replace a class|interchangeable|loose coupling|swap|easy to replace|decoupling~The caller depends on what the object can do, not on which class it is.'] },
              { c: 'Ch 10', q: 'State one thing a class must do to implement an interface.', a: [
                '1 Write implements in the class header|implements|use implements|implements keyword|add implements',
                '2 Define every method in the interface|implement all methods|write all the methods|define all methods|provide bodies|write the methods|implement every method|override all methods|implement the methods',
                '4 Match each method header exactly|same signature|same parameters|match the signature|same name and parameters|same return type|match the headers',
                '5 Make those methods public|public|public methods|declare them public~Interface methods are public, so the class’s versions must be too.'] }
            ]
          },
          {
            id: 'cs-exceptions', code: 'Ch 11', title: 'Exceptions',
            covers: 'Stack traces, try and catch, throwing, preventing exceptions',
            prompts: [
              { c: 'Ch 11', q: 'State one reserved word used in exception handling.', a: [
                '1 try', '1 catch', '2 finally', '3 throw',
                '5 throws~Goes in a method header: this method may pass the exception to its caller.'] },
              { c: 'Ch 11', q: 'State one exception class.', a: [
                '1 NullPointerException|null pointer|npe|nullpointer',
                '1 ArrayIndexOutOfBoundsException|array index out of bounds|out of bounds|arrayindexoutofbounds',
                '2 ArithmeticException|arithmetic|divide by zero|division by zero',
                '2 NumberFormatException|number format|numberformat',
                '3 IndexOutOfBoundsException|indexoutofbounds|index out of bounds',
                '3 StringIndexOutOfBoundsException|string index out of bounds',
                '3 IllegalArgumentException|illegal argument',
                '3 Exception|runtimeexception|runtime exception',
                '4 InputMismatchException|input mismatch',
                '4 IOException|filenotfoundexception|file not found|io exception',
                '5 ClassCastException|class cast~Thrown when you cast an object to a class it does not belong to.'] },
              { c: 'Ch 11', q: 'State one category of exception or error.', a: [
                '1 Checked exception|checked',
                '2 Unchecked exception|unchecked|runtime exception|runtimeexception|run-time exception',
                '5 Error|errors|stackoverflowerror|outofmemoryerror|stack overflow~A serious problem, such as running out of memory, that a program should not try to catch.'] },
              { c: 'Ch 11', q: 'State one piece of information in a stack trace.', a: [
                '1 Line number|line|line numbers|which line',
                '1 Exception type|exception name|type of exception|exception|error type|name of the exception|exception class|type',
                '2 Error message|message|description|detail message',
                '3 Method name|method|methods|call chain|method calls|which method|call stack',
                '5 Class or file name|file name|class name|class|file|filename|classname~Each line of the trace names the class and the file as well as the method.'] },
              { c: 'Ch 11', q: 'State one thing a program can do in a catch block.', a: [
                '1 Print an error message|print|error message|message|show a message|tell the user|print a message|display an error',
                '2 Ask the user again|retry|ask again|try again|loop|re-prompt|reprompt|loop again|ask for input again',
                '3 Use a default value|default|default value|set a default|use 0',
                '4 End the program|exit|stop|quit|return|stop the program',
                '4 Print the stack trace|printstacktrace|stack trace|log|log the error|e.printstacktrace',
                '5 Throw it again|rethrow|throw|throw a new exception|re-throw|pass it on|throw another exception~Handle part of the problem here, then pass it up to the caller.'] },
              { c: 'Ch 11', q: 'State one method call that can throw an exception.', a: [
                '1 Integer.parseInt|parseint|parse int',
                '2 nextInt|scanner.nextint|next int|nextdouble',
                '3 charAt|substring|char at',
                '3 get|arraylist get|list.get|remove|set',
                '4 Double.parseDouble|parsedouble',
                '4 A method called on null|null.method|calling a method on null|null|any method on a null reference',
                '5 A constructor or method you wrote|your own|withdraw|constructor|setscore|new drink|your own method|my own method|a method with throw~Any method can: write throw new IllegalArgumentException("...") inside it.'] },
              { c: 'Ch 11', q: 'State one way to prevent an exception without try and catch.', a: [
                '1 Check with an if first|if statement|if|validate|validation|check first|check the input|input validation|check before|validate input',
                '2 Bounds check|check the index|index < length|check the length|check bounds|check size|i < length|check the range',
                '3 Null check|check for null|!= null|if not null|check null',
                '4 Check for zero before dividing|check for zero|divide by zero check|!= 0|check divisor',
                '5 hasNextInt|hasnext|has next int|hasnextdouble|scanner.hasnextint~Ask the Scanner whether the next token is a number before you read it.'] },
              { c: 'Ch 11', q: 'State one kind of text that makes `Integer.parseInt` throw a NumberFormatException.', a: [
                '1 Letters|abc|hello|text|a word|word|ten|a name',
                '2 A decimal|3.5|1.5|2.5|decimal|decimal number|double|12.0',
                '3 An empty string|""|empty|nothing|blank|empty string',
                '4 Spaces|a space|space|whitespace|12 34',
                '4 Symbols|$5|a symbol|punctuation|1,000|comma|symbol',
                '5 A number too large for an int|too big|too large|3000000000|out of range|9999999999|too big for int|a huge number~The text is all digits, but the value does not fit in 32 bits.'],
                x: ['-5|a negative number|negative~parseInt accepts a minus sign: "-5" becomes −5.'] }
            ]
          }
        ]
      }
    ]
  }]);
})(typeof window !== 'undefined' ? window : globalThis);
