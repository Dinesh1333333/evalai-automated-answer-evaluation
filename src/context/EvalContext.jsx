import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockFaculty, mockStudents, mockEvaluations, mockStudentResults, mockDoubtBank, getMarksMatrix } from '../mockData/mockDb';

const EvalContext = createContext();

export function EvalProvider({ children }) {
  const defaultUsers = [
    {
      id: 'F01',
      name: 'Prof. Sarah Jenkins',
      email: 'sarah.jenkins@evalai.edu',
      password: 'password123',
      role: 'faculty',
      department: 'Computer Science',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
    },
    {
      id: 'F02',
      name: 'Dr. Alan Turing',
      email: 'alan.turing@evalai.edu',
      password: 'password123',
      role: 'faculty',
      department: 'Mathematics',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    {
      id: 'S01',
      name: 'Alexander Wright',
      email: 'alex.wright@evalai.edu',
      password: 'password123',
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'
    },
    {
      id: 'S02',
      name: 'Beatrice Vance',
      email: 'beatrice.v@evalai.edu',
      password: 'password123',
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150'
    }
  ];

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('evalai_users');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('evalai_users', JSON.stringify(defaultUsers));
    return defaultUsers;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('evalai_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [evaluations, setEvaluations] = useState(() => {
    const saved = localStorage.getItem('evalai_evaluations');
    return saved ? JSON.parse(saved) : mockEvaluations;
  });

  const [studentResults, setStudentResults] = useState(() => {
    const saved = localStorage.getItem('evalai_results');
    return saved ? JSON.parse(saved) : mockStudentResults;
  });

  useEffect(() => {
    localStorage.setItem('evalai_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('evalai_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('evalai_evaluations', JSON.stringify(evaluations));
  }, [evaluations]);

  useEffect(() => {
    localStorage.setItem('evalai_results', JSON.stringify(studentResults));
  }, [studentResults]);

  // Signup handler (only registers, does not log in)
  const signUp = async (userData) => {
    const { name, email, password, role } = userData;
    if (!name || !email || !password || !role) {
      throw new Error('All fields are required.');
    }

    const emailLower = email.toLowerCase();
    
    // Read existing users from localStorage
    const savedUsersStr = localStorage.getItem('evalai_users');
    const existingUsers = savedUsersStr ? JSON.parse(savedUsersStr) : defaultUsers;

    // Check if email is already registered
    const existing = existingUsers.find(u => u.email.toLowerCase() === emailLower);
    if (existing) {
      throw new Error('Email already registered.');
    }

    const newUser = {
      id: `${role === 'faculty' ? 'F' : 'S'}${Date.now()}`,
      name,
      email: emailLower,
      password,
      role,
      department: role === 'faculty' ? 'Computer Science' : undefined,
      avatar: role === 'faculty' 
        ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
        : 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'
    };

    const updatedUsers = [...existingUsers, newUser];
    
    // Save updated users to localStorage
    localStorage.setItem('evalai_users', JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    
    return newUser;
  };

  // Login handler
  const login = (email, password, role) => {
    const emailLower = email.toLowerCase();
    
    // Read existing users from localStorage
    const savedUsersStr = localStorage.getItem('evalai_users');
    const existingUsers = savedUsersStr ? JSON.parse(savedUsersStr) : defaultUsers;

    const user = existingUsers.find(u => u.email.toLowerCase() === emailLower && u.role === role);
    if (!user) {
      throw new Error('User not found.');
    }
    if (user.password !== password) {
      throw new Error('Incorrect password.');
    }

    setCurrentUser(user);
    localStorage.setItem('evalai_current_user', JSON.stringify(user));
    return user;
  };

  // Logout handler
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('evalai_current_user');
  };

  // Create empty evaluation
  const createEvaluation = (examName, subjectCode, className, sectionName, maxMarks) => {
    const newEval = {
      id: `E${Date.now()}`,
      title: `${examName} - ${subjectCode}`,
      class: className,
      section: sectionName,
      date: new Date().toISOString().split('T')[0],
      status: 'Draft',
      createdBy: currentUser?.id || 'F01',
      totalStudents: 0,
      maxMarks: maxMarks ? parseInt(maxMarks) : null,
      questions: []
    };
    setEvaluations(prev => [newEval, ...prev]);
    return newEval.id;
  };

  // Update questions (parsed from paper)
  const updateEvaluationQuestions = (evalId, questions) => {
    setEvaluations(prev => prev.map(e => {
      if (e.id === evalId) {
        return { ...e, questions, totalStudents: 0 };
      }
      return e;
    }));
  };

  // Update general status
  const updateEvaluationStatus = (evalId, status) => {
    setEvaluations(prev => prev.map(e => {
      if (e.id === evalId) {
        return { ...e, status };
      }
      return e;
    }));
  };

  // Set simulated results for newly uploaded students
  const runSimulatedEvaluation = (evalId) => {
    // Generate realistic grades for mockStudents
    const currentEval = evaluations.find(e => e.id === evalId);
    if (!currentEval) return;

    const newResults = { ...studentResults };

    mockStudents.forEach((student, studentIndex) => {
      if (!newResults[student.id]) {
        newResults[student.id] = {};
      }
      newResults[student.id][evalId] = {};

      currentEval.questions.forEach((q) => {
        // Base scoring profile
        const randomFactor = 0.6 + ((studentIndex + parseInt(q.id.replace(/\D/g, '') || 1)) % 5) * 0.08; // 0.6 to 0.92
        const score = Math.round(q.maxMarks * randomFactor * 2) / 2;
        const finalScore = Math.min(q.maxMarks, Math.max(1, score));

        const correctness = Math.round(randomFactor * 100);
        const conceptCoverage = Math.round((randomFactor - 0.05) * 100);
        const completeness = Math.round((randomFactor - 0.1) * 100);
        const relevance = 100;

        newResults[student.id][evalId][q.id] = {
          score: finalScore,
          feedback: `AI Feedback: Student demonstrated a clear understanding of ${q.section}. The logic was correct, but some points in the explanation were slightly summarized. Check detailed rubric scoring.`,
          correct_points: [`Understood the basic definition of ${q.id}`, `Followed structured steps correctly`],
          missing_points: [`Omitted detailed intermediate derivation / complexity proof`],
          incorrect_points: [],
          rubric_breakdown: { correctness, conceptCoverage, completeness, relevance },
          transcript: `This is the digital transcription of ${student.name}'s handwriting for ${q.id}. The student explained that the method is applied dynamically. The calculations are written step-by-step.`
        };
      });
    });

    setStudentResults(newResults);

    // Update evaluation properties: totalStudents and status
    setEvaluations(prev => prev.map(e => {
      if (e.id === evalId) {
        return { ...e, status: 'Completed', totalStudents: mockStudents.length };
      }
      return e;
    }));
  };

  // Get marks matrix rows
  const getMatrix = (evalId) => {
    const evaluation = evaluations.find(e => e.id === evalId);
    if (!evaluation) return [];

    return mockStudents.map(student => {
      const studentGrades = studentResults[student.id]?.[evalId] || {};
      const row = {
        studentId: student.id,
        studentName: student.name,
        studentEmail: student.email,
      };

      let totalScore = 0;
      const uniqueSections = [...new Set(evaluation.questions.map(q => q.section))];

      evaluation.questions.forEach(q => {
        const qGrade = studentGrades[q.id] || { score: 0 };
        row[q.id] = qGrade.score;
        totalScore += qGrade.score;
      });

      // Calculate totals per section dynamically
      uniqueSections.forEach(secName => {
        row[secName] = evaluation.questions
          .filter(q => q.section === secName)
          .reduce((sum, q) => sum + (studentGrades[q.id]?.score || 0), 0);
      });

      row.total = totalScore;

      return row;
    });
  };

  // Doubt assistant response search
  const getDoubtReply = (qId, query) => {
    const defaultResponse = {
      reply: "I am your AI Doubt Assistant. I have reviewed your handwriting transcript and the grading rubric. Please ask a specific question about your marks, the correctness criteria, or how to improve!"
    };

    const questionDoubts = mockDoubtBank[qId] || mockDoubtBank['Q1'];
    const queryLower = query.toLowerCase();

    const match = questionDoubts.find(db =>
      db.keywords.some(keyword => queryLower.includes(keyword))
    );

    return match ? { reply: match.reply } : defaultResponse;
  };

  return (
    <EvalContext.Provider value={{
      currentUser,
      evaluations,
      studentResults,
      login,
      logout,
      signUp,
      createEvaluation,
      updateEvaluationQuestions,
      updateEvaluationStatus,
      runSimulatedEvaluation,
      getMatrix,
      getDoubtReply
    }}>
      {children}
    </EvalContext.Provider>
  );
}

export function useEval() {
  const context = useContext(EvalContext);
  if (!context) {
    throw new Error('useEval must be used within an EvalProvider');
  }
  return context;
}

export const AuthContext = EvalContext;
export const AuthProvider = EvalProvider;
export function useAuth() {
  return useEval();
}
