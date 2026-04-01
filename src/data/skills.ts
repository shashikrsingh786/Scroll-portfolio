import { Code2, Server, Database, Cloud, Wrench } from 'lucide-react';

export interface Skill {
    name: string;
    proficiency: number;
    category: string;
}

export interface SkillCategory {
    name: string;
    icon: any;
    skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
    {
        name: "Frontend",
        icon: Code2,
        skills: [
            { name: "React", proficiency: 90, category: "Frontend" },
            { name: "TypeScript", proficiency: 85, category: "Frontend" },
            { name: "JavaScript", proficiency: 90, category: "Frontend" },
            { name: "HTML5/CSS3", proficiency: 95, category: "Frontend" },
            { name: "Tailwind CSS", proficiency: 90, category: "Frontend" },
            { name: "Bootstrap", proficiency: 85, category: "Frontend" },
            { name: "React Native", proficiency: 80, category: "Frontend" }
        ]
    },
    {
        name: "Backend",
        icon: Server,
        skills: [
            { name: "Node.js", proficiency: 85, category: "Backend" },
            { name: "Express", proficiency: 85, category: "Backend" },
            { name: "Java", proficiency: 80, category: "Backend" },
            { name: "Spring Boot", proficiency: 75, category: "Backend" },
            { name: "FastAPI", proficiency: 70, category: "Backend" },
            { name: "Python", proficiency: 75, category: "Backend" }
        ]
    },
    {
        name: "Database",
        icon: Database,
        skills: [
            { name: "PostgreSQL", proficiency: 80, category: "Database" },
            { name: "MongoDB", proficiency: 85, category: "Database" },
            { name: "MySQL", proficiency: 80, category: "Database" }
        ]
    },
    {
        name: "DevOps & Cloud",
        icon: Cloud,
        skills: [
            { name: "Appwrite Cloud", proficiency: 80, category: "Cloud" },
            { name: "Git/GitHub", proficiency: 90, category: "DevOps" }
        ]
    },
    {
        name: "Core",
        icon: Wrench,
        skills: [
            { name: "Data Structures", proficiency: 80, category: "Core" },
            { name: "Algorithms", proficiency: 80, category: "Core" },
            { name: "REST APIs", proficiency: 90, category: "Core" },
            { name: "JWT Auth", proficiency: 85, category: "Core" }
        ]
    }
];
