import React from 'react';

const SKILL_CATEGORIES = [
    {
        title: "Frontend & Full Stack",
        skills: [
            { name: "MERN Stack", icon: "/skills-icon.svg" },
            { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
            { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
            { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
            { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
            { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
            { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
            { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
            { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
            { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" }
        ]
    },
    {
        title: "Systems & Backend",
        skills: [
            { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
            { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
            { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" }
        ]
    },
    {
        title: "Tools & Operations",
        skills: [
            { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
            { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
            { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
            { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
            { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
            { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
            { name: "Cursor", icon: "/cursor-logo.png" },
            { name: "Antigravity", icon: "/antigravity-logo.png" }
        ]
    }
];

export function SkillsApp() {
    return (
        <div className="h-full w-full bg-[#f8f9fa] dark:bg-[#1a1b1e] text-gray-800 dark:text-gray-200 overflow-y-auto p-6 md:p-10 select-none">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12 text-center mt-6">
                    <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-blue-500 to-purple-500">
                        Technical Arsenal
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
                        A comprehensive overview of the programming languages, frameworks, and tools I use to build modern software.
                    </p>
                </div>

                <div className="flex flex-col gap-10">
                    {SKILL_CATEGORIES.map((category, idx) => (
                        <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
                            <h2 className="text-xl font-bold mb-6 pb-2 border-b border-gray-200 dark:border-gray-800 flex items-center gap-2">
                                {category.title}
                            </h2>
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-6">
                                {category.skills.map((skill, sIdx) => (
                                    <div
                                        key={sIdx}
                                        className="group bg-white dark:bg-[#25262b] border border-gray-200 dark:border-gray-800 rounded-2xl p-5 flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-green-500/50 dark:hover:border-green-500/50"
                                    >
                                        <div className="w-14 h-14 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                            <img
                                                src={skill.icon}
                                                alt={skill.name}
                                                className="max-w-full max-h-full drop-shadow-sm filter dark:brightness-110"
                                                loading="lazy"
                                            />
                                        </div>
                                        <span className="text-xs font-semibold text-center text-gray-600 dark:text-gray-300 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Custom animation utility just for this component */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                    @keyframes fadeInUp {
                        from { opacity: 0; transform: translateY(20px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fade-in-up {
                        animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
                    }
                `}} />
            </div>
        </div>
    );
}
