import { AboutApp } from '../apps/AboutApp';
import { TerminalApp } from '../apps/TerminalApp';
import { CompilerApp } from '../apps/CompilerApp';
import { ArcadeApp } from '../apps/ArcadeApp';
import { MusicPlayerApp } from '../apps/MusicPlayerApp';
import { SettingsApp } from '../apps/SettingsApp';
import { SkillsApp } from '../apps/SkillsApp';
import { BrowserApp } from '../apps/BrowserApp';
import { VideoPlayerApp } from '../apps/VideoPlayerApp';
import { AppStoreApp } from '../apps/AppStoreApp';
import { ChatApp } from '../apps/ChatApp';
import {EmailApp}  from '../apps/EmailApp';

const MacIcon = (url) => () => (
    <img src={url} alt="App Icon" className="w-full h-full object-contain drop-shadow-md" />
);

export const APP_REGISTRY = [
    {
        id: 'about',
        title: 'About Me',
        icon: MacIcon('https://upload.wikimedia.org/wikipedia/commons/c/c9/Finder_Icon_macOS_Big_Sur.png'),
        component: AboutApp,
        width: 700,
        height: 500
    },
    {
        id: 'terminal',
        title: 'Terminal',
        icon: MacIcon('https://img.icons8.com/color/512/console.png'),
        component: TerminalApp,
        width: 650,
        height: 450
    },
    {
        id: 'compiler',
        title: 'Code Compiler',
        icon: MacIcon('https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg'),
        component: CompilerApp,
        width: 900,
        height: 600
    },
    {
        id: 'chat',
        title: 'Messages',
        icon: MacIcon('https://img.icons8.com/color/512/chat--v1.png'),
        component: ChatApp,
        width: 800,
        height: 600
    },
    {
        id: 'arcade',
        title: 'Games Arcade',
        icon: MacIcon('https://img.icons8.com/color/512/apple-arcade.png'),
        component: ArcadeApp,
        width: 950,
        height: 650
    },
    {
        id: 'music',
        title: 'Music Player',
        icon: MacIcon('https://img.icons8.com/color/512/apple-music.png'),
        component: MusicPlayerApp,
        width: 850,
        height: 550
    },
    {
        id: 'appstore',
        title: 'App Store',
        icon: MacIcon('https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/App_Store_%28iOS%29.svg/2048px-App_Store_%28iOS%29.svg.png'),
        component: AppStoreApp,
        width: 860,
        height: 640
    },
    {
        id: 'browser',
        title: 'Browser',
        icon: MacIcon('https://img.icons8.com/color/512/safari--v1.png'),
        component: BrowserApp,
        width: 900,
        height: 620
    },
    {
        id: 'video',
        title: 'Video Player',
        icon: MacIcon('https://img.icons8.com/color/512/video.png'),
        component: VideoPlayerApp,
        width: 960,
        height: 600
    },
    {
        id: 'settings',
        title: 'Settings',
        icon: MacIcon('https://img.icons8.com/color/512/settings--v1.png'),
        component: SettingsApp,
        width: 800,
        height: 650
    },
    {
        id: 'skills',
        title: 'Skills & Tech',
        icon: MacIcon('/skills-icon.svg'),
        component: SkillsApp,
        width: 900,
        height: 700
    },
    {
        id: 'email',
        title: 'Email',
        icon: MacIcon('https://img.icons8.com/color/512/gmail.png'),
        component: EmailApp,
        width: 720,
        height: 520
    }
];
