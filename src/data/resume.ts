export interface PersonalInfo {
    name: string;
    title: string;
    tagline: string;
    email: string;
    phone?: string;
    location: string;
    website?: string;
    github: string;
    linkedin: string;
    twitter?: string;
    bio: string[];
    resumeUrl: string;
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    duration: string;
    description: string[];
    technologies: string[];
    logo?: string;
    companyUrl?: string;
}

export interface Education {
    id: string;
    institution: string;
    degree: string;
    field: string;
    startYear: string;
    endYear: string;
    grade?: string;
    achievements?: string[];
}

export interface Certification {
    id: string;
    name: string;
    issuer: string;
    date: string;
    credentialId?: string;
    url?: string;
    badge?: string;
}

export const personalInfo: PersonalInfo = {
    name: "Shashi Kumar Singh",
    title: "Full Stack Developer",
    tagline: "Building digital experiences that matter",
    email: "shashikumarsingh686@gmail.com",
    phone: "+91-8527192366",
    location: "Gurgaon, India",
    github: "https://github.com/shashikrsingh786",
    linkedin: "https://linkedin.com/in/shashikrsingh786",
    bio: [
        "Results-driven software engineer with expertise in full-stack development and collaborative problem solving. Skilled in designing scalable systems, building intuitive user interfaces, and automating workflows across web and mobile platforms.",
        "Currently working as an Associate Software Engineer at Streams Solutions, where I've delivered high-impact solutions including a Work-from-Home Policy Portal, a self-hosted Timesheet system, and an Asset Management Module integrated with NetSuite.",
        "Passionate about leveraging modern technologies like React, Node.js, and GenAI to solve real-world business challenges."
    ],
    resumeUrl: "/resume.pdf"
};

export const experiences: Experience[] = [
    {
        id: "streams-solutions",
        company: "Streams Solutions",
        position: "Associate Software Engineer",
        location: "Gurgaon",
        startDate: "Nov 2023",
        endDate: "Present",
        duration: "Present",
        description: [
            "Designed and implemented a complete Work-from-Home Policy Portal within the internal HR management system.",
            "Developed an in-house Timesheet and Productivity Tracking System, saving the company over $10,000 annually by eliminating third-party licensing costs.",
            "Built a robust Asset Management Module for SEIU client employees, integrated with NetSuite for seamless synchronization.",
            "Engineered a comprehensive Performance Review Portal to automate the entire review cycle with configurable stages and dynamic assessment forms.",
            "Developed an advanced OCR-based Invoice Processing API using Python, FastAPI, Tesseract, and Gemini API."
        ],
        technologies: ["React", "Node.js", "Python", "FastAPI", "NetSuite", "GenAI"]
    }
];

export const education: Education[] = [
    {
        id: "kcc-itm",
        institution: "KCC Institute of Technology and Management",
        degree: "Bachelor of Computer Applications (BCA)",
        field: "Computer Science",
        startYear: "2020",
        endYear: "2023",
        grade: "8.41 CGPA"
    },
    {
        id: "avr-public-school",
        institution: "AVR Public School",
        degree: "Senior Secondary (12th grade)",
        field: "Non-Medical",
        startYear: "2019",
        endYear: "2020",
        grade: "86%"
    }
];

export const certifications: Certification[] = [
    {
        id: "full-stack-java",
        name: "Full-Stack Java",
        issuer: "CETPA Infotech",
        date: "2023"
    },
    {
        id: "dsa",
        name: "Complete DSA Course",
        issuer: "Apna College",
        date: "2023"
    }
];
