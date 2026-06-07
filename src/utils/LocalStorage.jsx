const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "e@e.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Monthly Report",
        description: "Generate and compile sales data for the month.",
        date: "2025-06-28",
        category: "Reporting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Client Follow-up",
        description: "Contact clients regarding contract renewals.",
        date: "2025-06-29",
        category: "Client Communication",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "System Audit",
        description: "Conduct security checks and report vulnerabilities.",
        date: "2025-06-25",
        category: "IT",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskSummary: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Website Update",
        description: "Update homepage banner and add new features.",
        date: "2025-06-30",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix Login Bug",
        description: "Resolve user login issue in staging.",
        date: "2025-06-27",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Add Payment Gateway",
        description: "Integrate Razorpay API to checkout process.",
        date: "2025-07-01",
        category: "Development",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team Stand-up",
        description: "Present progress and blockers to the team.",
        date: "2025-06-29",
        category: "Meetings",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskSummary: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 3,
    firstName: "Karan",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Social Media Plan",
        description: "Draft social content for next week.",
        date: "2025-06-26",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Campaign Review",
        description: "Analyze performance of recent campaigns.",
        date: "2025-06-30",
        category: "Marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Ad Budget Proposal",
        description: "Propose budget for July advertising.",
        date: "2025-07-01",
        category: "Marketing",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Client Feedback Summary",
        description: "Summarize feedback from June clients.",
        date: "2025-06-28",
        category: "Client Communication",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Failed Ad Campaign",
        description: "Assess the failure of campaign #407.",
        date: "2025-06-25",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ],
    taskSummary: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    }
  },
  {
    id: 4,
    firstName: "Meena",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Database Migration",
        description: "Migrate production DB to new server.",
        date: "2025-06-27",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Create Backup Policy",
        description: "Define backup frequency and schedule.",
        date: "2025-06-29",
        category: "IT",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Security Patch Update",
        description: "Install latest security updates.",
        date: "2025-06-30",
        category: "IT",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskSummary: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 5,
    firstName: "Riya",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Policy Document Review",
        description: "Review and update HR policies.",
        date: "2025-06-26",
        category: "HR",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Recruitment Planning",
        description: "Plan July hiring strategy.",
        date: "2025-06-28",
        category: "HR",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Onboarding Presentation",
        description: "Prepare material for new joiners.",
        date: "2025-07-01",
        category: "HR",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Training Feedback Analysis",
        description: "Evaluate feedback from training program.",
        date: "2025-06-29",
        category: "HR",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Missed Orientation",
        description: "Missed conducting the June orientation session.",
        date: "2025-06-24",
        category: "HR",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Create Employee Survey",
        description: "Design mid-year employee feedback survey.",
        date: "2025-06-30",
        category: "HR",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskSummary: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 1
    }
  }
];

const admin = [
  {
    id: 1,
    firstName: "Vikram",
    email: "admin@example.com",
    password: "123"
  }
];


export const setLocalStorage = () => {
  localStorage.setItem("employees",JSON.stringify(employees));
  localStorage.setItem("admin",JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return {employees, admin};
};