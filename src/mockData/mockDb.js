// Mock Database for EvalAI (Frontend-Only)

export const mockFaculty = [
  { id: 'F01', name: 'Prof. Sarah Jenkins', email: 'sarah.jenkins@evalai.edu', department: 'Computer Science', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
  { id: 'F02', name: 'Dr. Alan Turing', email: 'alan.turing@evalai.edu', department: 'Mathematics', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' }
];

export const mockStudents = [
  { id: 'S01', name: 'Alexander Wright', email: 'alex.wright@evalai.edu', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150' },
  { id: 'S02', name: 'Beatrice Vance', email: 'beatrice.v@evalai.edu', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150' },
  { id: 'S03', name: 'Christopher Nolan', email: 'c.nolan@evalai.edu', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
  { id: 'S04', name: 'Diana Prince', email: 'diana.p@evalai.edu', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
  { id: 'S05', name: 'Ethan Hunt', email: 'ethan.h@evalai.edu', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150' },
  { id: 'S06', name: 'Fiona Gallagher', email: 'fiona.g@evalai.edu', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
  { id: 'S07', name: 'George Costanza', email: 'george.c@evalai.edu', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150' },
  { id: 'S08', name: 'Hannah Abbott', email: 'hannah.a@evalai.edu', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
  { id: 'S09', name: 'Ian Malcolm', email: 'ian.m@evalai.edu', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150' },
  { id: 'S10', name: 'Julia Roberts', email: 'julia.r@evalai.edu', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150' }
];

export const mockEvaluations = [
  {
    id: 'E01',
    title: 'Data Structures & Algorithms - Midterm',
    class: 'CS-201',
    section: 'A',
    date: '2026-07-10',
    status: 'Completed', // Completed, Draft, Processing, Uploaded
    createdBy: 'F01',
    totalStudents: 10,
    questions: [
      {
        id: 'Q1',
        section: 'Section A - Core Concepts',
        text: 'Explain the difference between a stack and a queue. Give one real-world application of each.',
        maxMarks: 10,
        expectedAnswer: 'A stack is a linear data structure following LIFO (Last In First Out), where insertions and deletions happen at the top. Applications include undo operations in text editors. A queue is a linear data structure following FIFO (First In First Out), where insertion happens at the rear and deletion at the front. Applications include print job scheduling.',
        keyConcepts: ['LIFO vs FIFO', 'Stack push/pop operations', 'Queue enqueue/dequeue operations', 'Real-world application for stack (e.g. undo/backtracking)', 'Real-world application for queue (e.g. printers/queues)'],
        rubricWeights: { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 }
      },
      {
        id: 'Q2',
        section: 'Section A - Core Concepts',
        text: 'Describe the steps of Dijkstra\'s algorithm for finding the shortest path in a graph.',
        maxMarks: 15,
        expectedAnswer: '1. Initialize distances to all vertices as infinity and source vertex as 0. 2. Push all vertices into a priority queue. 3. While priority queue is not empty, extract the vertex u with the minimum distance. 4. For each adjacent vertex v, relax the edge: if dist[u] + weight(u,v) < dist[v], update dist[v] and reinsert in priority queue.',
        keyConcepts: ['Initialization (dist=infinity, source=0)', 'Priority Queue usage', 'Vertex relaxation step', 'Greedy choice (extract-min)', 'Correctness/complexity explanation'],
        rubricWeights: { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 }
      },
      {
        id: 'Q3',
        section: 'Section B - Code & Applications',
        text: 'Implement a function to detect a cycle in a singly linked list in O(N) time and O(1) space.',
        maxMarks: 15,
        expectedAnswer: 'Use Floyd\'s Cycle Detection (Tortoise and Hare) algorithm. Initialize two pointers: slow and fast, at the head of the list. Move slow by one step and fast by two steps. If there is a cycle, the two pointers will meet at some node. If fast reaches NULL, there is no cycle.',
        keyConcepts: ['Floyd\'s Cycle Finding algorithm', 'Slow and Fast pointers initialization', 'Loop condition (fast != null && fast.next != null)', 'Meeting point check (slow == fast)', 'Time complexity O(N) & Space complexity O(1)'],
        rubricWeights: { correctness: 50, conceptCoverage: 20, completeness: 20, relevance: 10 }
      },
      {
        id: 'Q4',
        section: 'Section B - Code & Applications',
        text: 'Compare Quick Sort and Merge Sort in terms of average/worst case time complexity, space complexity, and stability.',
        maxMarks: 10,
        expectedAnswer: 'Quick Sort: Average time O(N log N), Worst case O(N^2) when array is sorted. Space complexity O(log N) auxiliary. Unstable sorting algorithm. Merge Sort: Average and Worst case time O(N log N). Space complexity O(N) auxiliary. Stable sorting algorithm.',
        keyConcepts: ['Quick Sort O(N log N) / O(N^2) time & O(log N) space', 'Merge Sort O(N log N) time & O(N) space', 'Sorting stability difference', 'Divide and conquer strategy', 'In-place vs out-of-place characteristics'],
        rubricWeights: { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 }
      }
    ]
  },
  {
    id: 'E02',
    title: 'Introduction to Artificial Intelligence',
    class: 'AI-301',
    section: 'B',
    date: '2026-07-20',
    status: 'Draft',
    createdBy: 'F01',
    totalStudents: 0,
    questions: [
      {
        id: 'Q1',
        section: 'Section A - Basics',
        text: 'What is the difference between supervised and unsupervised learning?',
        maxMarks: 10,
        expectedAnswer: 'Supervised learning uses labeled training data to train models that predict labels or continuous values. Unsupervised learning uses unlabeled data to discover hidden patterns, structures, or groupings.',
        keyConcepts: ['Labeled vs Unlabeled data', 'Training/Goal difference', 'Examples (Regression/Classification vs Clustering/Association)'],
        rubricWeights: { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 }
      },
      {
        id: 'Q2',
        section: 'Section B - Advanced',
        text: 'Explain the concept of backpropagation in Neural Networks.',
        maxMarks: 15,
        expectedAnswer: 'Backpropagation is an algorithm for training neural networks by calculating the gradient of the loss function with respect to weights using the chain rule. Gradients are propagated backward from the output layer to the input layer to update weights and minimize loss.',
        keyConcepts: ['Chain rule of calculus', 'Loss function gradient', 'Weight update formula', 'Forward pass vs backward pass'],
        rubricWeights: { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 }
      }
    ]
  }
];

// Student results map: studentId -> evaluationId -> { qId: { score, feedback, rubric_breakdown: {}, correct_points: [], missing_points: [], incorrect_points: [], transcript } }
export const mockStudentResults = {
  S01: {
    E01: {
      Q1: {
        score: 9.0,
        feedback: 'Excellent explanation of both stack and queue principles. Handled operations well. Missed mentioning that stack top pointer updates on push/pop, which cost a small completeness point, but overall a solid response.',
        correct_points: ['Accurately defined stack as LIFO', 'Accurately defined queue as FIFO', 'Provided correct undo operation stack application', 'Provided correct printer job queue application'],
        missing_points: ['Did not explicitly mention top-of-stack memory reference pointers'],
        incorrect_points: [],
        rubric_breakdown: { correctness: 100, conceptCoverage: 100, completeness: 70, relevance: 100 },
        transcript: 'A stack is a linear data structure that follows the Last In First Out (LIFO) order. You can think of it like a stack of books where you add to the top and remove from the top. A real world application is the undo history in Microsoft Word, where the last change is popped off first. A queue is First In First Out (FIFO), like a queue of people at a bus stop. A real world app is a printer queue processing print jobs in order.'
      },
      Q2: {
        score: 11.5,
        feedback: 'Described the steps of Dijkstra\'s algorithm clearly. Missed detail on edge relaxation formula: dist[u] + weight(u,v) < dist[v]. Mentioned updating adjacent distances generally, but did not write down the formula.',
        correct_points: ['Identified initialization step with infinity distances', 'Used min-priority queue strategy', 'Discussed greedy vertex extraction', 'Provided average O(E log V) complexity details'],
        missing_points: ['Missed the mathematical edge relaxation formula'],
        incorrect_points: [],
        rubric_breakdown: { correctness: 80, conceptCoverage: 90, completeness: 60, relevance: 100 },
        transcript: 'Dijkstra\'s algorithm finds the shortest path. First, you set all node distances to infinity except the start node, which is 0. Put all nodes into a min priority queue. While it is not empty, pop the node with the smallest distance. For each neighbor, check if the current distance plus edge weight is smaller than the neighbor\'s distance. If so, update the neighbor\'s distance. Repeat until the queue is empty.'
      },
      Q3: {
        score: 14.0,
        feedback: 'Correct implementation of Floyd\'s Cycle Detection (Tortoise and Hare). Minor point deducted as space complexity justification was a bit brief.',
        correct_points: ['Used two pointers (slow and fast)', 'Correctly incremented slow by 1 and fast by 2', 'Identified condition for loop termination', 'Correctly noted O(N) time and O(1) space complexity'],
        missing_points: ['Brief explanation of auxiliary space footprint'],
        incorrect_points: [],
        rubric_breakdown: { correctness: 100, conceptCoverage: 100, completeness: 80, relevance: 100 },
        transcript: 'We can detect a cycle in a linked list using Floyd\'s tortoise and hare algorithm. We set two pointers, slow and fast, at the head. We loop while fast and fast.next are not null. In the loop, slow moves 1 step and fast moves 2 steps. If they meet (slow == fast), there is a cycle. Otherwise, if fast reaches the end, no cycle. Time is O(N) as we traverse the list once. Space is O(1) because we only use two pointer variables.'
      },
      Q4: {
        score: 8.5,
        feedback: 'Great comparison. Provided accurate details on worst cases and stability differences.',
        correct_points: ['Quick sort O(N log N) average / O(N^2) worst case', 'Merge sort O(N log N) overall', 'Correctly stated merge sort is stable, quick sort is unstable', 'Correctly noted space: Quick sort O(log N), Merge sort O(N)'],
        missing_points: ['Failed to explain why Quick Sort worst-case happens (pivot issues)'],
        incorrect_points: [],
        rubric_breakdown: { correctness: 90, conceptCoverage: 90, completeness: 70, relevance: 100 },
        transcript: 'Quick Sort has O(N log N) average and O(N^2) worst case. It is an in-place algorithm using O(log N) stack space, and it is unstable. Merge Sort has O(N log N) in all cases, requires O(N) extra space, and is a stable sorting algorithm because it preserves the relative order of identical elements.'
      }
    }
  },
  S02: {
    E01: {
      Q1: {
        score: 7.5,
        feedback: 'Concepts were mostly accurate. Real-world application for Stack was missing, and Queue application was weak.',
        correct_points: ['Accurately defined stack as LIFO', 'Accurately defined queue as FIFO', 'Provided correct queue application (ticket queue)'],
        missing_points: ['Failed to provide stack real-world application', 'Incomplete stack operations explanation'],
        incorrect_points: [],
        rubric_breakdown: { correctness: 90, conceptCoverage: 70, completeness: 50, relevance: 100 },
        transcript: 'Stack is Last In First Out. You push and pop from the top of the stack. Queue is First In First Out. You add to the back and remove from the front. An application of a queue is a ticket queue where the first person gets the ticket first.'
      },
      Q2: {
        score: 13.0,
        feedback: 'Very thorough explanation. Steps are laid out logically, and relaxation formula is present.',
        correct_points: ['Wrote full relaxation inequality', 'Initializations correct', 'Priority queue concept included', 'Detailed step-by-step description'],
        missing_points: ['Failed to mention graph constraint: negative edge weights are not allowed'],
        incorrect_points: [],
        rubric_breakdown: { correctness: 100, conceptCoverage: 90, completeness: 80, relevance: 100 },
        transcript: 'Dijkstra\'s algorithm solves the single-source shortest path problem. 1. Initialize dist[v] = infinity for all v, dist[source] = 0. 2. Put nodes in priority queue. 3. While queue is not empty, extract vertex u with min dist. 4. For each neighbor v: if dist[u] + weight(u,v) < dist[v], update dist[v] = dist[u] + weight. Note that this algorithm only works for graphs with non-negative edge weights.'
      },
      Q3: {
        score: 10.0,
        feedback: 'Implemented the slow-fast pointer approach but the written code snippet had a syntax error in loop termination and failed to handle empty list edge cases.',
        correct_points: ['Used two-pointer technique', 'Moving slow by 1, fast by 2 steps'],
        missing_points: ['Did not handle empty list node (head == null)', 'Missing fast.next check, which causes null pointer exception'],
        incorrect_points: ['Loop code syntax error: while(fast != null) instead of while(fast != null && fast.next != null)'],
        rubric_breakdown: { correctness: 60, conceptCoverage: 70, completeness: 60, relevance: 100 },
        transcript: 'To find if there is a loop, use two pointers slow and fast. Set both to head. while (fast != null) { slow = slow.next; fast = fast.next.next; if (slow == fast) return true; } return false;'
      },
      Q4: {
        score: 9.0,
        feedback: 'Comprehensive comparative overview. Included pivot selection and merge step details.',
        correct_points: ['Stated time and space complexities correctly', 'Explained stability difference', 'Stated divide and conquer mechanism'],
        missing_points: ['Missed mentioning in-place vs out-of-place attributes'],
        incorrect_points: [],
        rubric_breakdown: { correctness: 100, conceptCoverage: 90, completeness: 80, relevance: 100 },
        transcript: 'Quick Sort: time O(n log n) avg, O(n^2) worst case. Space O(log n). It is unstable. Merge Sort: time O(n log n) all cases. Space O(n). It is stable because elements of equal value do not swap positions. Both are divide-and-conquer.'
      }
    }
  },
  S03: {
    E01: {
      Q1: { score: 8.0, feedback: 'Good overall, stack details were correct but queue FIFO application was slightly generic.', correct_points: ['LIFO explanation', 'FIFO explanation', 'Undo stack application'], missing_points: ['Better queue application details'], incorrect_points: [], rubric_breakdown: { correctness: 90, conceptCoverage: 80, completeness: 70, relevance: 100 }, transcript: 'Stack is LIFO like stack of dishes. Queue is FIFO like a checkout line. Pushing and popping are stack operations, while enqueuing and dequeuing are queue operations. Undo stack is an application.' },
      Q2: { score: 9.0, feedback: 'Steps were generic. Did not mention min-priority queue, which is central to Dijkstra\'s greedy approach.', correct_points: ['Initialization step', 'Distance updating concept'], missing_points: ['Priority queue / min-heap optimization details', 'Time complexity detail'], incorrect_points: [], rubric_breakdown: { correctness: 60, conceptCoverage: 60, completeness: 60, relevance: 100 }, transcript: 'Dijkstra: start by assigning 0 to source node, and infinity to all other nodes. Check all neighbors, update their values, then choose the next node with the lowest value and repeat.' },
      Q3: { score: 11.5, feedback: 'Explained cycle detection well, but code lacked variable initialization statements.', correct_points: ['Two pointers slow/fast logic', 'Pointers meeting detection'], missing_points: ['Initialization statements (slow = head, fast = head) omitted in transcript text'], incorrect_points: [], rubric_breakdown: { correctness: 80, conceptCoverage: 80, completeness: 70, relevance: 100 }, transcript: 'We move slow pointer one step and fast pointer two steps. If there is a loop, they meet. Code: while(fast && fast.next) { slow = slow.next; fast = fast.next.next; if(slow == fast) return true; }' },
      Q4: { score: 7.0, feedback: 'Stated complexities, but got Quick Sort space complexity incorrect (stated O(1) instead of O(log N)).', correct_points: ['Time complexities correct', 'Stability comparisons correct'], missing_points: ['Auxiliary stack space complexity detail'], incorrect_points: ['Stated Quick Sort auxiliary space is O(1)'], rubric_breakdown: { correctness: 60, conceptCoverage: 80, completeness: 70, relevance: 100 }, transcript: 'Quick sort is O(n log n) average and O(n^2) worst case. It is unstable and has O(1) space. Merge sort is O(n log n) always, stable, and requires O(n) space.' }
    }
  },
  S04: {
    E01: {
      Q1: { score: 9.5, feedback: 'Excellent response. Provided clear, complete comparisons and applications.', correct_points: ['LIFO/FIFO definitions', 'Stack push/pop details', 'Queue enqueue/dequeue details', 'Undo application', 'Printer scheduler application'], missing_points: [], incorrect_points: [], rubric_breakdown: { correctness: 100, conceptCoverage: 100, completeness: 90, relevance: 100 }, transcript: 'Stack: LIFO. Push adds to top, pop removes from top. Real world: back button in browser. Queue: FIFO. Enqueue adds to rear, dequeue removes from front. Real world: CPU task scheduling.' },
      Q2: { score: 14.5, feedback: 'Brilliant response. Highly detailed algorithm description. Included negative edge constraints.', correct_points: ['All initialization steps', 'Relaxation formula', 'Priority queue structure', 'Complexity details', 'Constraint on negative weights'], missing_points: [], incorrect_points: [], rubric_breakdown: { correctness: 100, conceptCoverage: 100, completeness: 100, relevance: 100 }, transcript: 'Dijkstra\'s algorithm: Set dist[s] = 0, others to infinity. Insert all vertices into min priority queue. while Q is not empty, u = Q.extractMin(). For each neighbor v of u, relax edge: if dist[u] + w(u,v) < dist[v], then dist[v] = dist[u] + w(u,v) and update Q. It uses a greedy approach and runs in O(E log V) with binary heap. It fails on negative weight edges.' },
      Q3: { score: 13.5, feedback: 'Strong implementation. Got everything correct, with minor spelling errors in comments.', correct_points: ['Pointers initialization and step sizes', 'Correct boundary checking', 'Complexity explanation'], missing_points: [], incorrect_points: [], rubric_breakdown: { correctness: 100, conceptCoverage: 90, completeness: 90, relevance: 100 }, transcript: 'Floyd\'s algorithm: Node* slow = head; Node* fast = head; while(fast != nullptr && fast->next != nullptr) { slow = slow->next; fast = fast->next->next; if(slow == fast) return true; } return false; Time complexity: O(N) because the pointers enter the loop and meet in at most N steps. Space is O(1) since no extra memory is allocated.' },
      Q4: { score: 9.5, feedback: 'High-quality comparison. Very complete.', correct_points: ['All time and space complexities', 'Stability definitions', 'Divide and conquer details'], missing_points: [], incorrect_points: [], rubric_breakdown: { correctness: 100, conceptCoverage: 100, completeness: 90, relevance: 100 }, transcript: 'Merge Sort: stable, time O(n log n) worst/avg, space O(n). Quick Sort: unstable, time O(n log n) avg, O(n^2) worst case, space O(log n) due to recursive call stack. Merge Sort is out-of-place; Quick Sort is in-place.' }
    }
  }
};

// Generate random grading for S05-S10 to complete the marks matrix dynamically
const remainingStudents = ['S05', 'S06', 'S07', 'S08', 'S09', 'S10'];
const questionsList = [
  { id: 'Q1', maxMarks: 10, name: 'Stack vs Queue' },
  { id: 'Q2', maxMarks: 15, name: 'Dijkstra\'s' },
  { id: 'Q3', maxMarks: 15, name: 'Cycle Detection' },
  { id: 'Q4', maxMarks: 10, name: 'Quick vs Merge' }
];

remainingStudents.forEach((studentId, idx) => {
  mockStudentResults[studentId] = { E01: {} };
  questionsList.forEach((q) => {
    // Generate scores centered around 70-85% performance
    const factor = 0.65 + ((idx + q.maxMarks) % 4) * 0.1; // yields 0.65, 0.75, 0.85, 0.95
    const scoreVal = Math.round((q.maxMarks * factor) * 2) / 2;
    const finalScore = Math.min(q.maxMarks, Math.max(2, scoreVal));

    const correctness = Math.round(factor * 100);
    const conceptCoverage = Math.round((factor - 0.05) * 100);
    const completeness = Math.round((factor - 0.1) * 100);
    const relevance = 100;

    mockStudentResults[studentId].E01[q.id] = {
      score: finalScore,
      feedback: `Simulated automatic grading for ${studentId}. Good application of core concepts. Rubric applied systematically. Minor adjustments in completeness check.`,
      correct_points: ['Identified core structure concepts', 'Correct complexity notation'],
      missing_points: ['Slightly brief in overall explanations'],
      incorrect_points: [],
      rubric_breakdown: { correctness, conceptCoverage, completeness, relevance },
      transcript: `Handwritten transcript response from student ${studentId} for ${q.name}. Core points are covered. The student discussed the main properties, and worked through the examples. Space and time bounds were explicitly mentioned.`
    };
  });
});

export const mockDoubtBank = {
  Q1: [
    {
      keywords: ['why', 'lose', 'lost', 'marks', 'score'],
      reply: 'You scored 9.0/10.0. You lost 1.0 mark under the "Completeness" rubric criteria because you didn\'t state that the stack top pointer updates on push/pop operations. Your stack/queue comparison and applications were otherwise completely correct!'
    },
    {
      keywords: ['application', 'real-world', 'example'],
      reply: 'For the stack application, you mentioned the "undo operation" in editors, which is perfect because it follows the Last-In-First-Out (LIFO) pattern. For the queue, you mentioned print job scheduling (First-In-First-Out / FIFO). Both are solid, real-world examples.'
    },
    {
      keywords: ['lifo', 'fifo', 'difference'],
      reply: 'The fundamental difference is the order of access. Stacks are Last-In-First-Out (LIFO): the element added last is removed first (e.g. stack of plates). Queues are First-In-First-Out (FIFO): the element added first is removed first (e.g. ticket queue).'
    }
  ],
  Q2: [
    {
      keywords: ['why', 'lose', 'lost', 'marks', 'score'],
      reply: 'You scored 11.5/15.0. You lost marks mainly because you did not write out the formal edge relaxation condition: `if dist[u] + weight(u,v) < dist[v] then dist[v] = dist[u] + weight(u,v)`. Stating it conceptually is good, but the mathematical formula is required for full credit.'
    },
    {
      keywords: ['relaxation', 'relax'],
      reply: 'Edge relaxation is the process of finding a shorter path to a vertex `v` through an intermediate vertex `u`. The formula is: `if dist[u] + weight(u,v) < dist[v]` update `dist[v] = dist[u] + weight(u,v)`.'
    },
    {
      keywords: ['negative', 'weights'],
      reply: 'Dijkstra\'s algorithm assumes edge weights are non-negative. If there are negative edges, a vertex could be extracted from the priority queue and marked as visited, but a shorter path to it could be discovered later, breaking the greedy choice property. For negative weights, Bellman-Ford should be used instead.'
    }
  ],
  Q3: [
    {
      keywords: ['why', 'lose', 'lost', 'marks', 'score'],
      reply: 'You scored 14.0/15.0. You only lost 1.0 mark because your description of the auxiliary space complexity was extremely brief. You wrote "Space is O(1)" without explaining that it is because only two node pointer reference variables (slow and fast) are allocated, regardless of list size.'
    },
    {
      keywords: ['tortoise', 'hare', 'floyd', 'pointers'],
      reply: 'Floyd\'s Cycle Detection uses two pointers moving at different speeds: a slow pointer (tortoise) moving 1 node at a time, and a fast pointer (hare) moving 2 nodes at a time. If there is a cycle, the fast pointer will eventually wrap around and meet the slow pointer. If there is no cycle, the fast pointer will hit the end (NULL).'
    }
  ],
  Q4: [
    {
      keywords: ['why', 'lose', 'lost', 'marks', 'score'],
      reply: 'You scored 8.5/10.0. The deduction of 1.5 marks was due to: (1) not explaining why the worst-case time complexity of Quick Sort (O(N^2)) occurs (which happens when the pivot selection consistently selects the smallest/largest element in a sorted/reverse-sorted array) and (2) missing the in-place vs out-of-place detail.'
    },
    {
      keywords: ['stability', 'stable'],
      reply: 'A sorting algorithm is stable if it preserves the relative order of elements with equal keys. Merge Sort is stable. Quick Sort is generally unstable because partition swaps can change the relative order of equal items.'
    }
  ]
};

// Helper function to dynamically compute matrix values for an evaluation
export function getMarksMatrix(evalId) {
  const evaluation = mockEvaluations.find(e => e.id === evalId);
  if (!evaluation) return [];

  return mockStudents.map(student => {
    const studentGrades = mockStudentResults[student.id]?.[evalId] || {};
    const row = {
      studentId: student.id,
      studentName: student.name,
      studentEmail: student.email,
    };

    let totalScore = 0;
    let sectionAScore = 0;
    let sectionBScore = 0;

    evaluation.questions.forEach(q => {
      const qGrade = studentGrades[q.id] || { score: 0 };
      row[q.id] = qGrade.score;
      totalScore += qGrade.score;

      if (q.section.toLowerCase().includes('section a')) {
        sectionAScore += qGrade.score;
      } else if (q.section.toLowerCase().includes('section b')) {
        sectionBScore += qGrade.score;
      }
    });

    row.sectionA = sectionAScore;
    row.sectionB = sectionBScore;
    row.total = totalScore;

    return row;
  });
}
