/* Questions for both games. Edit text here; keep the structure. */
window.SITE_INFO = {
 "badge": "Grade 11 · Unit 5 · Week 13 · Session 2",
 "titleText": "Merge Sort in Python Games",
 "warmup": {
  "label": "Warm-up",
  "sub": "Guess today’s topic"
 },
 "wrapup": {
  "label": "Wrap-up",
  "sub": "Prove you got it"
 },
 "titleHTML": "<span class=\"c1\">M</span><span class=\"c2\">e</span><span class=\"c3\">r</span><span class=\"c4\">g</span><span class=\"c5\">e</span> <span class=\"c1\">S</span><span class=\"c2\">o</span><span class=\"c3\">r</span><span class=\"c4\">t</span> <span class=\"c5\">i</span><span class=\"c1\">n</span> <span class=\"c2\">P</span><span class=\"c3\">y</span><span class=\"c4\">t</span><span class=\"c5\">h</span><span class=\"c1\">o</span><span class=\"c2\">n</span> <span class=\"c3\">G</span><span class=\"c4\">a</span><span class=\"c5\">m</span><span class=\"c1\">e</span><span class=\"c2\">s</span>"
};
window.GAMES = {
 "warmup": {
  "badge": "Grade 11 · Unit 5 · Session 2 · Warm-up",
  "name": "Call Yourself!",
  "intro": "Halves, merges and functions that call themselves hide today’s mystery idea. Every correct answer flips a letter. Crack it early for +200!",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Each correct answer flips 1 letter",
   "Guess the mystery early: +200",
   "Your score appears live on the smart board"
  ],
  "seconds": 40,
  "points": 100,
  "floaters": [
   "//",
   "[:mid]",
   "def",
   "🔁",
   "✂️",
   "🧩",
   "L",
   "R"
  ],
  "mystery": {
   "label": "Today’s mystery idea",
   "phrase": "RECURSION",
   "order": [
    3,
    0,
    6,
    8,
    1,
    5,
    2,
    7,
    4
   ],
   "perCorrect": 1,
   "bonus": 200,
   "accept": [
    "recursion",
    "recursive",
    "recursive function",
    "recursion in python",
    "a recursive function"
   ],
   "finalQ": "Put all the clues together. Merge sort in Python mainly uses…",
   "finalOptions": [
    "Loops only",
    "Recursion",
    "Random numbers",
    "A database"
   ],
   "finalAnswer": 1,
   "finalWhy": "mergesort calls itself on each half: that is recursion."
  },
  "topic": "Merge sort in Python",
  "questions": [
   {
    "type": "mc",
    "ctx": "Recall",
    "skill": "Remember",
    "q": "The main idea of <b>divide and conquer</b> is…",
    "options": [
     "split a big problem into smaller ones, solve them, then combine",
     "sort the list in one pass",
     "compare every pair of numbers",
     "pick numbers at random"
    ],
    "answer": 0,
    "why": "Divide, conquer, combine."
   },
   {
    "type": "mc",
    "ctx": "Recall",
    "skill": "Remember",
    "q": "In merge sort, the <b>merge</b> step…",
    "options": [
     "joins two sorted lists into one sorted list",
     "splits the list in half",
     "deletes duplicates",
     "reverses the list"
    ],
    "answer": 0,
    "why": "Merge = combine two sorted lists."
   },
   {
    "type": "mc",
    "ctx": "Recall",
    "skill": "Understand",
    "q": "True or false: merge sort keeps splitting until every list has one element.",
    "options": [
     "True",
     "False"
    ],
    "answer": 0,
    "why": "A one-element list is already sorted."
   },
   {
    "type": "mc",
    "ctx": "Python",
    "skill": "Understand",
    "q": "What is <code>8 // 2</code> in Python?",
    "options": [
     "4",
     "4.0",
     "16",
     "0"
    ],
    "answer": 0,
    "why": "// is whole-number division."
   },
   {
    "type": "mc",
    "ctx": "Python",
    "skill": "Understand",
    "q": "What is <code>7 // 2</code> in Python?",
    "options": [
     "3",
     "3.5",
     "4",
     "2"
    ],
    "answer": 0,
    "why": "// drops the decimal part."
   },
   {
    "type": "mc",
    "ctx": "Slicing",
    "skill": "Apply",
    "q": "<code>nums = [4, 6, 3, 8]</code>. What is <code>nums[:2]</code>?",
    "options": [
     "[4, 6]",
     "[3, 8]",
     "[4, 6, 3]",
     "[6, 3]"
    ],
    "answer": 0,
    "why": "[:2] takes indexes 0 and 1."
   },
   {
    "type": "mc",
    "ctx": "Slicing",
    "skill": "Apply",
    "q": "<code>nums = [4, 6, 3, 8]</code>. What is <code>nums[2:]</code>?",
    "options": [
     "[3, 8]",
     "[4, 6]",
     "[6, 3, 8]",
     "[8]"
    ],
    "answer": 0,
    "why": "[2:] takes index 2 to the end."
   },
   {
    "type": "mc",
    "ctx": "Functions",
    "skill": "Understand",
    "q": "A function that <b>calls itself</b> is called…",
    "options": [
     "recursive",
     "a loop",
     "a list",
     "a module"
    ],
    "answer": 0,
    "why": "Recursion = a function calling itself."
   }
  ],
  "endHTML": "<div class=\"reveal\"><span class=\"pill\">Today’s idea</span><div class=\"big\" style=\"font:800 84px/1 'Baloo 2';margin:16px 0\">Recursion</div><p class=\"lede\">mergesort calls itself on L and on R, until each list has one element.</p></div>",
  "titleHTML": "<span class=\"c1\">C</span><span class=\"c2\">a</span><span class=\"c3\">l</span><span class=\"c4\">l</span><br><span class=\"c5\">Y</span><span class=\"c1\">o</span><span class=\"c2\">u</span><span class=\"c3\">r</span><span class=\"c4\">s</span><span class=\"c5\">e</span><span class=\"c1\">l</span><span class=\"c2\">f</span><span class=\"c3\">!</span>"
 },
 "wrapup": {
  "badge": "Grade 11 · Unit 5 · Session 2 · Wrap-up",
  "name": "Code Merge Masters",
  "intro": "Eight challenges on today’s code: mid, L and R, the recursive calls, the three merge cases and the output.",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Read each line slowly",
   "Tap the line that does the job",
   "Your score appears live on the smart board"
  ],
  "seconds": 45,
  "points": 100,
  "floaters": [
   "mid",
   "L",
   "R",
   "i",
   "j",
   "k",
   "//",
   "def"
  ],
  "topic": "Merge sort in Python",
  "exit": {
   "q": "Explain how the mergesort function works. Use the words: mid, L, R, recursion and merge.",
   "placeholder": "First the function finds mid...",
   "model": "The function finds mid = len(mylist) // 2 and splits the list into L = mylist[:mid] and R = mylist[mid:]. It calls mergesort on L and on R (recursion) until each list has one element. Then it merges: it compares L[i] and R[j], copies the smaller one into mylist[k], and copies any items left in L or R."
  },
  "questions": [
   {
    "type": "mc",
    "ctx": "Split",
    "skill": "Apply",
    "q": "<code>mylist</code> has 8 elements. What is <code>mid</code>?",
    "options": [
     "4",
     "8",
     "2",
     "3"
    ],
    "answer": 0,
    "why": "8 // 2 = 4."
   },
   {
    "type": "mc",
    "ctx": "Split",
    "skill": "Apply",
    "q": "<code>mylist = [4, 6, 3, 8, 1, 5, 7, 2]</code>. What is <code>L</code>?",
    "options": [
     "[4, 6, 3, 8]",
     "[1, 5, 7, 2]",
     "[1, 2, 3, 4]",
     "[4, 6]"
    ],
    "answer": 0,
    "why": "L = mylist[:4]."
   },
   {
    "type": "line",
    "ctx": "Recursion",
    "skill": "Understand",
    "q": "Tap the line that makes the function <b>call itself</b> on the left half.",
    "code": [
     "def mergesort(mylist):",
     "    if len(mylist) > 1:",
     "        mid = len(mylist) // 2",
     "        L = mylist[:mid]",
     "        R = mylist[mid:]",
     "        mergesort(L)",
     "        mergesort(R)"
    ],
    "answer": 5,
    "why": "mergesort(L) is the recursive call on the left half."
   },
   {
    "type": "line",
    "ctx": "Base case",
    "skill": "Analyse",
    "q": "Tap the line that <b>stops</b> the recursion when a list has one element.",
    "code": [
     "def mergesort(mylist):",
     "    if len(mylist) > 1:",
     "        mid = len(mylist) // 2",
     "        L = mylist[:mid]",
     "        R = mylist[mid:]"
    ],
    "answer": 1,
    "why": "When len(mylist) > 1 is False, nothing more happens."
   },
   {
    "type": "mc",
    "ctx": "Merge",
    "skill": "Apply",
    "q": "<code>L = [3, 4]</code>, <code>R = [1, 5]</code>. Which number is copied into mylist first?",
    "options": [
     "1",
     "3",
     "4",
     "5"
    ],
    "answer": 0,
    "why": "Compare 3 and 1: 1 is smaller."
   },
   {
    "type": "mc",
    "ctx": "Merge",
    "skill": "Understand",
    "q": "<code>L</code> is empty but <code>R</code> still has <code>[7, 8]</code>. What happens?",
    "options": [
     "7 and 8 are copied into mylist",
     "the program stops",
     "R is sorted again",
     "L is filled with zeros"
    ],
    "answer": 0,
    "why": "Case 2: copy what is left in R."
   },
   {
    "type": "line",
    "ctx": "Pointers",
    "skill": "Analyse",
    "q": "Tap the line that moves to the <b>next place in mylist</b>.",
    "code": [
     "i = j = k = 0",
     "while i < len(L) and j < len(R):",
     "    if L[i] < R[j]:",
     "        mylist[k] = L[i]",
     "        i += 1",
     "    else:",
     "        mylist[k] = R[j]",
     "        j += 1",
     "    k += 1"
    ],
    "answer": 8,
    "why": "k += 1 moves to the next place."
   },
   {
    "type": "mc",
    "ctx": "Output",
    "skill": "Apply",
    "q": "What does the program print for <code>[4, 6, 3, 8, 1, 5, 7, 2]</code>?",
    "options": [
     "1 2 3 4 5 6 7 8",
     "8 7 6 5 4 3 2 1",
     "4 6 3 8 1 5 7 2",
     "[1, 2, 3, 4, 5, 6, 7, 8]"
    ],
    "answer": 0,
    "why": "end = \" \" prints the numbers on one line, with spaces."
   }
  ],
  "endHTML": "<div class=\"recap\"><div><b>Split</b>mid = len(mylist) // 2 · L = [:mid] · R = [mid:]</div><div><b>Recursion</b>mergesort(L) · mergesort(R)</div><div><b>Merge</b>compare L[i] and R[j], copy the smaller</div><div><b>Leftovers</b>copy what is left in L or R</div></div>",
  "titleHTML": "<span class=\"c1\">C</span><span class=\"c2\">o</span><span class=\"c3\">d</span><span class=\"c4\">e</span> <span class=\"c5\">M</span><span class=\"c1\">e</span><span class=\"c2\">r</span><span class=\"c3\">g</span><span class=\"c4\">e</span> <span class=\"c5\">M</span><span class=\"c1\">a</span><span class=\"c2\">s</span><span class=\"c3\">t</span><span class=\"c4\">e</span><span class=\"c5\">r</span><span class=\"c1\">s</span>"
 }
};
