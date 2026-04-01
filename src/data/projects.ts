export interface Project {
    id: string;
    name: string;
    tagline: string;
    description: string;
    longDescription?: string;
    technologies: string[];
    category: string;
    githubUrl: string;
    liveUrl?: string;
    videoUrl?: string;
    thumbnail: string;
    images: string[];
    stars?: number;
    forks?: number;
    features: string[];
    status: 'completed' | 'in-progress' | 'archived';
    featured: boolean;
}

export const projects: Project[] = [
    {
        id: "wanderlust",
        name: "WanderLust",
        tagline: "Property listing platform with map integration",
        description: "Full-stack web app for listing properties with user authentication, map integration, and review system.",
        technologies: ["Node.js", "Express", "MongoDB", "EJS", "Mongoose"],
        category: "Web App",
        githubUrl: "https://github.com/shashikrsingh786/WanderLust",
        thumbnail: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1000"
        ],
        features: ["User Authentication", "Map Integration", "Review System", "CRUD Operations"],
        status: 'completed',
        featured: true
    },
    {
        id: "quiz-management-system",
        name: "Quiz Management System",
        tagline: "Secure online quiz API",
        description: "RESTful Spring Boot API for creating, managing and securing online quizzes.",
        technologies: ["Java", "Spring Boot", "PostgreSQL", "JWT"],
        category: "API",
        githubUrl: "https://github.com/shashikrsingh786/Quiz-Management-System",
        thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=1000"
        ],
        features: ["RESTful API", "JWT Authentication", "Quiz Management", "Secure Scoring"],
        status: 'completed',
        featured: true
    },
    {
        id: "genflix",
        name: "GenFlix",
        tagline: "Video upload mobile application",
        description: "Mobile app for user video uploads with Appwrite backend and Expo routing.",
        technologies: ["React Native", "Expo Router", "Appwrite Cloud", "NativeWind CSS"],
        category: "Mobile App",
        githubUrl: "https://github.com/shashikrsingh786/GenFlix",
        thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1522869635100-8f47562584a5?auto=format&fit=crop&q=80&w=1000"
        ],
        features: ["Video Upload", "User Profiles", "Mobile Adaptive UI", "Cloud Backend"],
        status: 'completed',
        featured: true
    }
];

export const featuredProjects = projects.filter(p => p.featured);
export const webProjects = projects.filter(p => p.category === 'Web App');
export const mobileProjects = projects.filter(p => p.category === 'Mobile App');
