import normal from "./assets/normal.png"
import cheating from './assets/cheating.png'
export const candidatesData = [
    {
        name:"Ankur Thakur",
        role:"Front-End Dev 2-4",
        location: "Remote"
    },
    {
        name:"Ankur Kushwah",
        role:"Back-End Dev 7+",
        location: "Pune"
    },
    {
        name:"Ankur Bhati",
        role:"UI Interns",
        location: "Mumbai"
    },
    {
        name:"Ankur Pandey",
        role:"Python Dev 1-2",
        location: "Remote"
    }
]

export const cheatingDetection = [
    {
        image:normal,
        isCheat:false
    },
    {
        image:normal,
        isCheat:false
    },
    {
        image:normal,
        isCheat:false
    },
    {
        image:normal,
        isCheat:false
    },
    {
        image:cheating,
        isCheat:true
    },{
        image:cheating,
        isCheat:true
    },{
        image:cheating,
        isCheat:true
    }
]
export const userData = {
    name: "Rohit Ransore",
    company: "Across the globe",
    location: "pune",
    score: 75,
    other: {
      email: "rohitransore@gmail.com",
      test: "Product Designer SDE 1",
      role: "Product Designer SDE 1",
      hr: "Nikita",
      sentDate: "12 Mar, 2024",
      completeDate: "14 Mar 2024",
      timetaken: "15 mins, 10 sec",
      experience: "4+ years",
    },
  };
  export const performanceData = [
    {
      id:1,
      skill:"Rest API",
      level:"Intermediate",
      percentage:80
  
    },{
      id:2,
      skill:"Scripting",
      level:"Intermediate",
      percentage:30
    },
    {
      id:3,
      skill:"Problem Solving",
      level:"Basic",
      percentage:60
    },{
      id:4,
      skill:"System Design",
      level:"Basic",
      percentage:30
    }
  ]
  export const commentsData = [
    {
      id:1,
      username:"Nikita Jaat",
      comment:"Yes I agree",
      date:"12th, 2024"
    },{
      id:2,
      username:"Nikita Jaat",
      comment:"Yes I agree",
      date:"12th, 2024"
    }
  ]
  export const cheatingData = [
    {
      id:1,
      title:"Tab proctoring",
      subtitles:"Tracking of wether the candidate moved out of the tab dueing the test.",
      detected:true
    }
    // ,{
    //   id:2,
    //   title:"Tab proctoring",
    //   subtitles:"Tracking of wether the candidate moved out of the tab dueing the test.",
    //   detected:false
    // },{
    //   id:3,
    //   title:"Tab proctoring",
    //   subtitles:"Tracking of wether the candidate moved out of the tab dueing the test.",
    //   detected:true
    // },{
    //   id:4,
    //   title:"Tab proctoring",
    //   subtitles:"Tracking of wether the candidate moved out of the tab dueing the test.",
    //   detected:false
    // }
  ]
  export interface Filter {
    name: string;
    filters: { label: string; value: string | number | number[]; checked: boolean }[];
  }
  
  export interface Candidate {
    name: string;
    email?: string;
    phone?: string;
    status?: "Not Sent" | "Sent" | "Finished" | "Not Finished";
    deadline?: string;
    score?: [number,number] | number;
    //score?:number;
    link?: string;
    numId: number; // this is for client side only
    checked: boolean;
  }
  
  export interface Role {
    role_name: string;
    skills: string[];
    id: number;
  }
  
  // export const sampleRoles: Role[] = [
  //   {
  //     name: "Software Engineer",
  //     skills: ["JavaScript", "TypeScript", "React", "Node.js"],
  //     id:1,
  //   },
  //   {
  //     name: "Data Scientist",
  //     skills: ["Python", "R", "Machine Learning", "Data Analysis"],
  //     id:2,
  //   },
  //   {
  //     name: "Prompt Engineer",
  //     skills: ["English", "Basic Programming", "AI Tools"],
  //     id:3,
  //   },
  //   {
  //     name: "DevOps Engineer",
  //     skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
  //     id:4,
  //   },
  //   {
  //     name: "Product Manager",
  //     skills: ["Project Management", "Agile", "Communication", "Roadmapping"],
  //     id:5,
  //   },
  //   {
  //     name: "UI/UX Designer",
  //     skills: ["Sketch", "Figma", "Adobe XD", "User Research"],
  //     id:6,
  //   },
  //   {
  //     name: "Quality Assurance Engineer",
  //     skills: ["Test Automation", "Selenium", "Test Planning", "Bug Reporting"],
  //     id:7,
  //   },
  //   {
  //     name: "Backend Developer",
  //     skills: ["Java", "Spring Boot", "SQL", "Microservices"],
  //     id:8,
  //   },
  //   {
  //     name: "Frontend Developer",
  //     skills: ["HTML", "CSS", "JavaScript", "Vue.js"],
  //     id:9,
  //   },
  //   {
  //     name: "Mobile Developer",
  //     skills: ["Kotlin", "Swift", "React Native", "Flutter"],
  //     id:10,
  //   },
  //   {
  //     name: "System Administrator",
  //     skills: ["Linux", "Windows Server", "Network Configuration", "Scripting"],
  //     id:11,
  //   }
  // ];
  
  
  export const initialFilters: Filter[] = [
    {
      name: "Status",
      filters: [
        {
          label: "Not Sent",
          value: "Not Sent",
          checked: false,
        },
        {
          label: "Sent",
          value: "Sent",
          checked: false,
        },
        {
          label: "Finished",
          value: "Finished",
          checked: false,
        },
        {
          label: "Not Finished",
          value: "Not Finished",
          checked: false,
        },
      ],
    },
    {
      name: "Deadline",
      filters: [
        {
          label: "Yesterday",
          value: "yesterday",
          checked: false,
        },
        {
          label: "Today",
          value: "today",
          checked: false,
        },
        {
          label: "Tomorrow",
          value: "tomorrow",
          checked: false,
        },
        {
          label: "-",
          value: "N/A",
          checked: false,
        },
      ],
    },
    {
      name: "Score",
      filters: [
        {
          label: "Below 50%",
          //value:50,
          value: [0,50],
          checked: false,
        },
        {
          label: "50% - 60%",
          //value:60,
          value: [50,60],
          checked: false,
        },
        {
          label: "60% - 70%",
          //value:70,
          value: [60,70],
          checked: false,
        },
        {
          label: "70% - 80%",
          //value:80,
          value: [70,80],
          checked: false,
        },
        {
          label: "80% - 90%",
          //value:90,
          value: [80,90],
          checked: false,
        },
        {
          label: "Above 90%",
          //value:100
          value: [90,100],
          checked: false,
        },
      ],
    },
  ];

export const transcriptions = [
  {
    id:1,
    title:"Why should we select you for this role?",
    description:"I want this job because I believe it is a great fit for my skills and interests. I am excited about the opportunity to [describe specific aspect of the job or company] and I am eager to contribute to the team. I am motivated to learn and grow in this role, and I am confident that I can make a positive impact."
  },
  {
    id:2,
    title:"Why should we select you for this role?",
    description:"I want this job because I believe it is a great fit for my skills and interests. I am excited about the opportunity to [describe specific aspect of the job or company] and I am eager to contribute to the team. I am motivated to learn and grow in this role, and I am confident that I can make a positive impact."
  },
  {
    id:3,
    title:"Why should we select you for this role?",
    description:"I want this job because I believe it is a great fit for my skills and interests. I am excited about the opportunity to [describe specific aspect of the job or company] and I am eager to contribute to the team. I am motivated to learn and grow in this role, and I am confident that I can make a positive impact."
  } ,{
    id:4,
    title:"Why should we select you for this role?",
    description:"I want this job because I believe it is a great fit for my skills and interests. I am excited about the opportunity to [describe specific aspect of the job or company] and I am eager to contribute to the team. I am motivated to learn and grow in this role, and I am confident that I can make a positive impact."
  } ,{
    id:5,
    title:"Why should we select you for this role?",
    description:"I want this job because I believe it is a great fit for my skills and interests. I am excited about the opportunity to [describe specific aspect of the job or company] and I am eager to contribute to the team. I am motivated to learn and grow in this role, and I am confident that I can make a positive impact."
  }
]