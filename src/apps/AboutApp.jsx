import React from 'react';
import { Github, Linkedin, ExternalLink, Code2, MapPin, Phone, Mail } from 'lucide-react';

export function AboutApp() {
    return (
        <div className="about-app-container">
            <style dangerouslySetInnerHTML={{
                __html: `
                .about-app-container {
                    height: 100%;
                    width: 100%;
                    background-color: #fafafa;
                    color: #333;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                    display: flex;
                    flex-direction: column;
                }
                .about-scroll-area {
                    flex: 1;
                    overflow-y: auto;
                    padding: 30px 40px;
                }
                .about-header {
                    border-bottom: 1px solid #eaeaea;
                    padding-bottom: 20px;
                    margin-bottom: 25px;
                }
                .about-name {
                    font-size: 2.5rem;
                    font-weight: 800;
                    margin-bottom: 5px;
                    color: #111;
                    letter-spacing: -0.5px;
                }
                .about-title {
                    font-size: 1.25rem;
                    color: #0e639c;
                    font-weight: 600;
                    margin-bottom: 15px;
                }
                .about-contact {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 15px;
                    font-size: 0.9rem;
                    color: #555;
                    align-items: center;
                }
                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .contact-link {
                    color: #555;
                    text-decoration: none;
                    transition: color 0.2s;
                }
                .contact-link:hover {
                    color: #0e639c;
                }
                .about-section {
                    margin-bottom: 30px;
                }
                .section-title {
                    font-size: 1.4rem;
                    font-weight: 700;
                    color: #222;
                    margin-bottom: 15px;
                    padding-left: 10px;
                    border-left: 4px solid #0e639c;
                }
                .about-text {
                    line-height: 1.6;
                    font-size: 0.95rem;
                    color: #444;
                }
                .experience-item {
                    margin-bottom: 20px;
                }
                .experience-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    margin-bottom: 4px;
                }
                .role-title {
                    font-size: 1.1rem;
                    font-weight: 700;
                    color: #222;
                }
                .date-badge {
                    font-size: 0.8rem;
                    font-weight: 600;
                    color: #666;
                    background-color: #f0f0f0;
                    padding: 3px 8px;
                    border-radius: 4px;
                }
                .company-name {
                    color: #0e639c;
                    font-weight: 600;
                    font-size: 0.9rem;
                    margin-bottom: 10px;
                }
                .bullet-list {
                    padding-left: 20px;
                    line-height: 1.5;
                    font-size: 0.95rem;
                    color: #444;
                }
                .bullet-list li {
                    margin-bottom: 6px;
                }
                .project-grid {
                    display: flex;
                    flex-direction: column;
                    gap: 25px;
                }
                .project-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    margin-bottom: 8px;
                }
                .project-title {
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: #222;
                }
                .project-link {
                    font-size: 0.8rem;
                    font-weight: 600;
                    color: #0e639c;
                    text-decoration: none;
                    background-color: #e6f0f9;
                    padding: 3px 8px;
                    border-radius: 4px;
                    transition: background 0.2s;
                }
                .project-link:hover {
                    background-color: #d0e3f5;
                }
                .edu-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }
                @media (max-width: 600px) {
                    .edu-grid {
                        grid-template-columns: 1fr;
                    }
                }
                .edu-item {
                    margin-bottom: 15px;
                }
                .edu-degree {
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: #222;
                }
                .edu-school {
                    color: #0e639c;
                    font-weight: 500;
                    font-size: 0.9rem;
                    margin-top: 3px;
                }
                .edu-score {
                    color: #666;
                    font-size: 0.85rem;
                    margin-top: 3px;
                }
                .skills-box {
                    background-color: #f8f9fa;
                    border: 1px solid #eaeaea;
                    border-radius: 8px;
                    padding: 15px 20px;
                }
                .skill-row {
                    display: flex;
                    margin-bottom: 10px;
                    font-size: 0.95rem;
                }
                .skill-row:last-child {
                    margin-bottom: 0;
                }
                .skill-category {
                    font-weight: 700;
                    color: #222;
                    flex-basis: 120px;
                    flex-shrink: 0;
                }
                .skill-list {
                    color: #444;
                }
                @media (max-width: 600px) {
                    .skill-row {
                        flex-direction: column;
                    }
                    .skill-category {
                        margin-bottom: 4px;
                    }
                }
                
                /* Custom Scrollbar */
                .about-scroll-area::-webkit-scrollbar { width: 8px; }
                .about-scroll-area::-webkit-scrollbar-track { background: transparent; }
                .about-scroll-area::-webkit-scrollbar-thumb { background-color: rgba(0,0,0,0.2); border-radius: 4px; }
                .about-scroll-area::-webkit-scrollbar-thumb:hover { background-color: rgba(0,0,0,0.4); }
                
                /* Dark Mode Support */
                .dark-mode .about-app-container {
                    background-color: #1e1e1e;
                    color: #e0e0e0;
                }
                .dark-mode .about-header {
                    border-bottom-color: #333;
                }
                .dark-mode .about-name {
                    color: #fff;
                }
                .dark-mode .about-title {
                    color: #4ea8de;
                }
                .dark-mode .about-contact {
                    color: #aaa;
                }
                .dark-mode .contact-link {
                    color: #aaa;
                }
                .dark-mode .contact-link:hover {
                    color: #4ea8de;
                }
                .dark-mode .section-title {
                    color: #f5f5f5;
                    border-left-color: #4ea8de;
                }
                .dark-mode .about-text, .dark-mode .bullet-list {
                    color: #ccc;
                }
                .dark-mode .role-title, .dark-mode .project-title, .dark-mode .edu-degree, .dark-mode .skill-category {
                    color: #f5f5f5;
                }
                .dark-mode .company-name, .dark-mode .edu-school {
                    color: #4ea8de;
                }
                .dark-mode .date-badge {
                    background-color: #333;
                    color: #aaa;
                }
                .dark-mode .project-link {
                    background-color: #2b3a4a;
                    color: #4ea8de;
                }
                .dark-mode .project-link:hover {
                    background-color: #36495d;
                }
                .dark-mode .skills-box {
                    background-color: #252525;
                    border-color: #333;
                }
                .dark-mode .skill-list {
                    color: #ccc;
                }
                .dark-mode .edu-score {
                    color: #999;
                }
                .dark-mode .about-scroll-area::-webkit-scrollbar-thumb { background-color: rgba(255,255,255,0.2); }
                .dark-mode .about-scroll-area::-webkit-scrollbar-thumb:hover { background-color: rgba(255,255,255,0.4); }
            `}} />

            <div className="about-scroll-area">
                <header className="about-header">
                    <h1 className="about-name">Ashutosh Ranjan</h1>
                    <h2 className="about-title">Full Stack (MERN) & AI Developer</h2>
                    <div className="about-contact">
                        <span className="contact-item"><MapPin size={16} /> Patna, Bihar, India</span>
                        <span className="contact-item"><Phone size={16} /> +91-8521514973</span>
                        <span className="contact-item"><Mail size={16} /> kumarashu493@gmail.com</span>
                        <a href="https://github.com/ashutoshranjan-cmd" target="_blank" rel="noopener noreferrer" className="contact-item contact-link"><Github size={16} /> GitHub</a>
                        <a href="https://www.linkedin.com/in/ashutosh-ranjan-a2087b203/" target="_blank" rel="noopener noreferrer" className="contact-item contact-link"><Linkedin size={16} /> LinkedIn</a>
                        <a href="https://ashutosh-ranjan-portfolio.netlify.app/" target="_blank" rel="noopener noreferrer" className="contact-item contact-link"><ExternalLink size={16} /> Portfolio</a>
                        <a href="https://leetcode.com/u/kumarashu493/" target="_blank" rel="noopener noreferrer" className="contact-item contact-link"><Code2 size={16} /> LeetCode</a>
                    </div>
                </header>

                <section className="about-section">
                    <h3 className="section-title">Summary</h3>
                    <p className="about-text">
                        Full Stack (MERN) and AI Developer with experience building scalable SaaS platforms, AI-driven systems,
                        and modern web applications. Strong knowledge of LLMs, RAG pipelines, vector search, and FastAPI.
                        Experienced in deploying production systems on VPS servers and integrating APIs and third-party services.
                    </p>
                </section>

                <section className="about-section">
                    <h3 className="section-title">Experience</h3>
                    <div className="experience-item">
                        <div className="experience-header">
                            <h4 className="role-title">Software Developer</h4>
                            <span className="date-badge">Jan 2025 – Present</span>
                        </div>
                        <div className="company-name">Zippyfin.io</div>
                        <ul className="bullet-list">
                            <li>Building scalable web applications and backend services.</li>
                            <li>Developing interfaces and APIs using React.js and Node.js.</li>
                            <li>Integrating APIs and payment systems for financial applications.</li>
                            <li>Improving performance, reliability, and deployment workflows.</li>
                        </ul>
                    </div>

                    <div className="experience-item">
                        <div className="experience-header">
                            <h4 className="role-title">Web Development Intern</h4>
                            <span className="date-badge">Jan 2023</span>
                        </div>
                        <div className="company-name">DotPlus, Patna</div>
                        <ul className="bullet-list">
                            <li>Developed features for School Care, a school management system.</li>
                            <li>Built a dashboard integrating admit cards, study materials, and tutorials.</li>
                            <li>Implemented SMTP email verification improving onboarding quality.</li>
                            <li>Worked with ASP.NET, MS SQL Server, and Visual Studio.</li>
                        </ul>
                    </div>
                </section>

                <section className="about-section">
                    <h3 className="section-title">Projects</h3>
                    <div className="project-grid">
                        <div>
                            <div className="project-header">
                                <h4 className="project-title">SiksaPath – School Management SaaS Platform</h4>
                                <span className="project-link">Live Platform</span>
                            </div>
                            <ul className="bullet-list">
                                <li>Contributed to a Laravel SaaS platform used by schools for academic management.</li>
                                <li>Deployed and configured the application on a Linux VPS server.</li>
                                <li>Performed bug fixing, maintenance, and feature improvements.</li>
                                <li>Supports student management, academic data, and administrative workflows.</li>
                            </ul>
                        </div>
                        <div>
                            <div className="project-header">
                                <h4 className="project-title">BuyyBox – Multi-Service B2B Commerce SaaS Platform</h4>
                                <span className="project-link">Live Platform</span>
                            </div>
                            <ul className="bullet-list">
                                <li>Built a B2B SaaS commerce platform for sellers and manufacturers.</li>
                                <li>Implemented Shopify-style store management with recharge, payments, flight and hotel booking.</li>
                                <li>Developed modules including wallet system and multi-vendor marketplace.</li>
                                <li>Designed scalable APIs supporting multiple services.</li>
                            </ul>
                        </div>
                        <div>
                            <div className="project-header">
                                <h4 className="project-title">RAG Assistant – AI Document QA System</h4>
                                <a href="https://github.com/ashutoshranjan-cmd/RAG_assistant" target="_blank" rel="noopener noreferrer" className="project-link">GitHub</a>
                            </div>
                            <ul className="bullet-list">
                                <li>Built a Retrieval Augmented Generation (RAG) system using FastAPI, React, FAISS, and Gemini.</li>
                                <li>Implemented PDF extraction, chunking, tokenization, and embeddings.</li>
                                <li>Integrated FAISS similarity search with LLM answer generation.</li>
                                <li>Designed a modern UI using Tailwind CSS.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="about-section">
                    <h3 className="section-title">Education</h3>
                    <div className="edu-grid">
                        <div className="edu-item">
                            <div className="experience-header">
                                <h4 className="edu-degree">MCA</h4>
                                <span className="date-badge">2025</span>
                            </div>
                            <div className="edu-school">Chandigarh University</div>
                            <div className="edu-score">CGPA: 8.3/10</div>
                        </div>
                        <div className="edu-item">
                            <div className="experience-header">
                                <h4 className="edu-degree">BCA</h4>
                                <span className="date-badge">2023</span>
                            </div>
                            <div className="edu-school">LNMI Patna</div>
                            <div className="edu-score">CGPA: 8.67/10</div>
                        </div>
                        <div className="edu-item">
                            <div className="experience-header">
                                <h4 className="edu-degree">Class 12th CBSE</h4>
                                <span className="date-badge">2019</span>
                            </div>
                            <div className="edu-score">Score: 72.4%</div>
                        </div>
                        <div className="edu-item">
                            <div className="experience-header">
                                <h4 className="edu-degree">Class 10th CBSE</h4>
                                <span className="date-badge">2017</span>
                            </div>
                            <div className="edu-score">CGPA: 9.8/10</div>
                        </div>
                    </div>
                </section>

                <section className="about-section">
                    <h3 className="section-title">Technical Skills</h3>
                    <div className="skills-box">
                        <div className="skill-row">
                            <div className="skill-category">Programming:</div>
                            <div className="skill-list">JavaScript, TypeScript, Python, C++, HTML, CSS</div>
                        </div>
                        <div className="skill-row">
                            <div className="skill-category">Frontend:</div>
                            <div className="skill-list">React.js, Redux Toolkit, Tailwind CSS, Material UI, Framer Motion</div>
                        </div>
                        <div className="skill-row">
                            <div className="skill-category">Backend:</div>
                            <div className="skill-list">Node.js, Express.js, FastAPI, REST APIs, WebRTC, Nodemailer, Laravel</div>
                        </div>
                        <div className="skill-row">
                            <div className="skill-category">AI/ML:</div>
                            <div className="skill-list">RAG Systems, FAISS Vector Search, Tokenization, Embeddings, LLM Prompting, Gemini API, AI-Assisted Development (Vibe Coding)</div>
                        </div>
                        <div className="skill-row">
                            <div className="skill-category">Databases:</div>
                            <div className="skill-list">MongoDB, Mongoose, SQL (Basics), MySQL</div>
                        </div>
                        <div className="skill-row">
                            <div className="skill-category">Tools:</div>
                            <div className="skill-list">Git, GitHub, Postman, VS Code, Cursor, Antigravity, Vercel, MongoDB Compass, VPS Deployment</div>
                        </div>
                    </div>
                </section>

                <section className="about-section" style={{ marginBottom: '10px' }}>
                    <h3 className="section-title">Achievements</h3>
                    <ul className="bullet-list">
                        <li>Secured <strong>2nd Position</strong> in <strong>Spontaneous Speech 2025</strong>, Chandigarh University. <a href="https://drive.google.com/file/d/1FT9KXPDWx8Oyumw20-S-PKWynHtddU8E/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{ color: '#0e639c' }}>View Certificate ↗</a></li>
                        <li>Selected in <strong>Phase 1 Evaluation</strong> of <strong>Projects Expo 2025</strong> for <em>Automated Car Parking System</em>. <a href="https://drive.google.com/file/d/1SJIjiTSWkoqd-la6sT4_QJdXKBi3cz7l/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{ color: '#0e639c' }}>View Certificate ↗</a></li>
                        <li>Solved 500+ Data Structures &amp; Algorithms problems on LeetCode.</li>
                        <li>Hacktoberfest 2020 Contributor – 2 PRs merged.</li>
                        <li>Completed Google Cloud Study Jam 2021.</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
