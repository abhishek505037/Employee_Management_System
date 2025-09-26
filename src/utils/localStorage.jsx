const employees = [
    {
        "id": 1,
        "email": "employee1@example.com",
        "password": "123",
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "failed": false,
                "title": "Prepare Sales Report",
                "description": "Compile and finalize the quarterly sales report for review.",
                "date": "2025-09-26",
                "category": "Reports"
            },
            {
                "active": true,
                "newTask": false,
                "failed": false,
                "title": "Client Follow-up",
                "description": "Contact top 5 clients to gather feedback on recent product updates.",
                "date": "2025-09-27",
                "category": "Client Relations"
            },
            {
                "active": false,
                "newTask": false,
                "failed": true,
                "title": "Update CRM Records",
                "description": "Ensure all leads are updated with the latest information in the CRM.",
                "date": "2025-09-25",
                "category": "Database"
            },
            {
                "active": true,
                "newTask": false,
                "failed": false,
                "title": "Marketing Strategy Review",
                "description": "Participate in the review meeting for Q4 marketing strategies.",
                "date": "2025-09-28",
                "category": "Marketing"
            }
        ]
    },
    {
        "id": 2,
        "email": "employee2@example.com",
        "password": "123",
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "failed": false,
                "title": "Inventory Audit",
                "description": "Conduct an audit of current inventory and report discrepancies.",
                "date": "2025-09-26",
                "category": "Inventory"
            },
            {
                "active": true,
                "newTask": false,
                "failed": false,
                "title": "Supplier Meeting",
                "description": "Meet with suppliers to negotiate better rates for raw materials.",
                "date": "2025-09-27",
                "category": "Procurement"
            },
            {
                "active": false,
                "newTask": false,
                "failed": false,
                "title": "Prepare Budget Forecast",
                "description": "Prepare a detailed forecast for the next financial quarter.",
                "date": "2025-09-29",
                "category": "Finance"
            }
        ]
    },
    {
        "id": 3,
        "email": "employee3@example.com",
        "password": "123",
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "failed": false,
                "title": "Design Landing Page",
                "description": "Create a new landing page for the product launch campaign.",
                "date": "2025-09-26",
                "category": "Design"
            },
            {
                "active": false,
                "newTask": false,
                "failed": true,
                "title": "Code Review",
                "description": "Review the codebase for the recent app update and document findings.",
                "date": "2025-09-25",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "failed": false,
                "title": "Team Training",
                "description": "Conduct training session on new development tools.",
                "date": "2025-09-30",
                "category": "Training"
            },
            {
                "active": true,
                "newTask": true,
                "failed": false,
                "title": "Fix Bugs",
                "description": "Address the reported bugs from the latest sprint.",
                "date": "2025-09-27",
                "category": "Development"
            }
        ]
    },
    {
        "id": 4,
        "email": "employee4@example.com",
        "password": "123",
        "tasks": [
            {
                "active": true,
                "newTask": false,
                "failed": false,
                "title": "Recruitment Drive",
                "description": "Organize a recruitment drive for new interns and full-time employees.",
                "date": "2025-09-28",
                "category": "HR"
            },
            {
                "active": true,
                "newTask": true,
                "failed": false,
                "title": "Performance Review",
                "description": "Conduct performance reviews for the HR team.",
                "date": "2025-09-29",
                "category": "HR"
            },
            {
                "active": false,
                "newTask": false,
                "failed": false,
                "title": "Finalize Policies",
                "description": "Finalize and publish the updated company policies.",
                "date": "2025-09-26",
                "category": "Administration"
            },
            {
                "active": false,
                "newTask": false,
                "failed": true,
                "title": "Employee Survey",
                "description": "Collect and analyze employee feedback survey.",
                "date": "2025-09-25",
                "category": "HR"
            },
            {
                "active": true,
                "newTask": false,
                "failed": false,
                "title": "Training Program",
                "description": "Plan and schedule upcoming training programs.",
                "date": "2025-09-30",
                "category": "Training"
            }
        ]
    },
    {
        "id": 5,
        "email": "employee5@example.com",
        "password": "123",
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "failed": false,
                "title": "Data Backup",
                "description": "Ensure that all servers are backed up to the cloud.",
                "date": "2025-09-26",
                "category": "IT"
            },
            {
                "active": false,
                "newTask": false,
                "failed": false,
                "title": "Network Optimization",
                "description": "Optimize the office network for better speed and reliability.",
                "date": "2025-09-27",
                "category": "IT"
            },
            {
                "active": true,
                "newTask": false,
                "failed": false,
                "title": "Software Update",
                "description": "Update internal software to the latest version.",
                "date": "2025-09-28",
                "category": "IT"
            },
            {
                "active": false,
                "newTask": false,
                "failed": true,
                "title": "Server Maintenance",
                "description": "Perform scheduled maintenance on production servers.",
                "date": "2025-09-25",
                "category": "IT"
            }
        ]
    }
];

const admin = [{
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
}
]


export const setLocalStorage = () => {
localStorage.setItem('employees',JSON.stringify(employees))
}

export const getLocalStorage = () => {
    
}