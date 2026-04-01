export const siteConfig = {
    name: "Shashi Kumar Singh",
    title: "Full Stack Developer",
    description: "Award-winning developer portfolio showcasing innovative web solutions",
    url: "https://shashikumarsingh.com",

    social: {
        github: "https://github.com/shashikrsingh786",
        linkedin: "https://linkedin.com/in/shashikrsingh786",
        email: "shashikumarsingh686@gmail.com"
    },

    videoScroll: {
        videos: [
            { src: "/videos/hero-intro.mp4", scrollRange: [0, 0.2] },
            { src: "/videos/hero-thinking.mp4", scrollRange: [0.2, 0.4] },
            { src: "/videos/hero-coding.mp4", scrollRange: [0.4, 0.6] },
            { src: "/videos/hero-presenting.mp4", scrollRange: [0.6, 0.8] },
            { src: "/videos/hero-outro.mp4", scrollRange: [0.8, 1] }
        ],
        containerHeight: "400vh"
    },

    navItems: [
        { name: "About", href: "#about" },
        { name: "Experience", href: "#experience" },
        { name: "Projects", href: "#projects" },
        { name: "Skills", href: "#skills" },
        { name: "Contact", href: "#contact" }
    ]
};
