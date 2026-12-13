const projects = [
    {
        id: 1, 
        name: "Intern Hub",
        hint: "Web",
        technologies_used: ["React.js", "Typescript", "Mantine UI", "Mongez", "Formik", "Yup", "CSS Modules", "JSON-server","REST API"],
        image: "Data/APIs/projects-api/images/intern-hub.png",
        website_link: "https://internships-nine.vercel.app/en",
        video_link: "https://intern-ships-iota.vercel.app/en",
        video_link_1: "https://drive.google.com/file/d/1D-XmYiB4bpvrTTgc22zCSw_iVFEsXRYV/view?usp=sharing"
    },
    {
        id: 2, 
        name: "E-commerce",
        hint: "Web",
        technologies_used: ["React.js", "JavaScript", "Mantine UI", "CSS", "JSON-server"],
        image: "Data/APIs/projects-api/images/E-commerce - Google Chrome 3_19_2025 2_13_07 AM.png",
        website_link: "https://simple-e-commerce-ihg01psia-megaheds-projects.vercel.app/",
        video_link: "https://drive.google.com/file/d/11koWaIKTKtJf3MHmJV3sJs32KRtVZbaf/view?usp=sharing"
    },
    {
        id: 3, 
        name: "Travelers",
        hint: "Web",
        technologies_used: ["HTML", "CSS", "Sass", "Bootstrap", "JavaScript"],
        image: "Data/APIs/projects-api/images/travels.png",
        website_link: "https://megahed-yahya-hamoud.github.io/project-semiFinal/",
        video_link: "https://drive.google.com/file/d/140-M953ns0yX0-PCnCfEAm-Uw1psGzoF/view?usp=sharing"
    },
    {
        id: 4, 
        name: "Age Calculator",
        hint: "Web",
        technologies_used: ["HTML", "CSS", "JavaScript"],
        image: "Data/APIs/projects-api/images/Age Calculator - Google Chrome 2024-07-14 23-55-32.mp4 12_17_2024 11_41_58 AM.png",
        website_link: "https://megahed-yahya-hamoud.github.io/Age_calculate/",
        video_link: "https://megahed-yahya-hamoud.github.io/Age_calculate/",
        video_link_1: "https://drive.google.com/file/d/17boVjtycmRJXNXhyAQ_T3y-5VBHu1BU3/view?usp=sharing"
    },
    {
        id: 5, 
        name: "Music Player",
        hint: "Web",
        technologies_used: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        image: "Data/APIs/projects-api/images/music-player.png",
        website_link: "https://megahed-yahya-hamoud.github.io/Music-Player-1/",
        video_link: "https://drive.google.com/file/d/1NUTfCjDHPj_kIIcKh3qs7OC4OrJrT7cy/view?usp=sharing"
    },
    {
        id: 6, 
        name: "Library",
        hint: "Web",
        technologies_used: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        image: "Data/APIs/projects-api/images/library.png",
        website_link: "https://megahed-yahya-hamoud.github.io/Library/",
        video_link: "https://drive.google.com/file/d/1S81zyax024owT48tNIsvOFcz8ir7x62c/view?usp=sharing"
    },
    {
        id: 7, 
        name: "To-Do list",
        hint: "Web",
        technologies_used: ["HTML", "CSS", "JavaScript"],
        image: "Data/APIs/projects-api/images/To-Do List - Google Chrome 3_17_2025 5_09_26 PM.png",
        website_link: "https://megahed-yahya-hamoud.github.io/To-Do-list/",
        video_link: "https://megahed-yahya-hamoud.github.io/To-Do-list/",
        video_link_1: "https://drive.google.com/file/d/1i1CFi5LjRv154pz39RqmYeOGNzFJ1cUI/view?usp=sharing"
    },
    {
        id: 8, 
        name: "Pato Restaurant",
        hint: "Design",
        technologies_used: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        image: "Data/APIs/projects-api/images/pato.png",
        website_link: "https://megahed-yahya-hamoud.github.io/Pato/",
        video_link: "https://megahed-yahya-hamoud.github.io/Pato/",
        video_link_1: "https://drive.google.com/file/d/1LyFqW8_hKW9LIlMIlA5nSKk05aNZvpFR/view?usp=sharing"
    },
    {
        id: 9, 
        name: "Sports Store",
        hint: "Web",
        technologies_used: ["React.js", "JavaScript", "Mantine UI", "CSS", "JSON-server"],
        image: "Data/APIs/projects-api/images/SportStore.png",
        website_link: "https://new-sport-store-liard.vercel.app/",
        video_link: "https://new-sport-store-liard.vercel.app/",
        video_link_1: "https://drive.google.com/file/d/15FLel4YG_y8JJjOL7zAMW4Tw6Qdkg5f0/view?usp=sharing"
    },
    {
        id: 10, 
        name: "Portfolio",
        hint: "Web",
        technologies_used: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        image: "Data/APIs/projects-api/images/portfolio.png",
        website_link: "https://megahed-yahya-hamoud.github.io/Portfolio/",
        video_link: "https://megahed-yahya-hamoud.github.io/Portfolio/",
        video_link_1: "https://drive.google.com/file/d/1MhGiGf6cPvDauuXha0eGSN9s8yCnqZVw/view?usp=sharing"
    },
    {
        id: 11, 
        name: "Rolex",
        hint: "Web",
        technologies_used: ["React", "Vite", "CSS Modules", "JavaScript" ],
        image: "Data/APIs/projects-api/images/rolex.png",
        website_link: "https://rolex-lemon.vercel.app",
        video_link: "https://rolex-lemon.vercel.app"
    },
    {
        id: 12, 
        name: "Dashboard",
        hint: "Design",
        technologies_used: ["Figma"],
        image: "Data/APIs/projects-api/images/dashboard.png",
        website_link: "https://www.figma.com/design/d59UisZdyTDfRrCRLz1KQB/Untitled?node-id=0-1&t=0w3ARH2OymrrRLKK-0",
        video_link: "https://drive.google.com/file/d/1dWsUJD4JfgAhx-HOnd9Jhssk6L62JCU4/view?usp=sharing"
    },
    {
        id: 13, 
        name: "Internships Portal (Nordic Slate)",
        hint: "Web",
        technologies_used: ["React.js", "TypeScript", "Vite", "React Router v6", "Axios", "Context API", "CSS Design Tokens", "JSON-server API"],
        image: "Data/APIs/projects-api/images/Internships-Portal-(Nordic Slate).png",
        website_link: "https://internships-nordic-slate-1.vercel.app/",
        video_link: "https://internships-nordic-slate-1.vercel.app/",
    },
    {
        id: 14, 
        name: "Career-Directory (Executive Meridian)",
        hint: "Web",
        technologies_used: ["React.js", "TypeScript", "Vite", "React Router v6", "Axios", "Context API", "CSS Design Tokens", "JSON-server API"],
        image: "Data/APIs/projects-api/images/Career-Directory-(Executive Meridian).png",
        website_link: "https://internships-executive-meridian-2.vercel.app/",
        video_link: "https://internships-executive-meridian-2.vercel.app/",
    },
]

export default projects ;
