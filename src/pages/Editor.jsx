import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useGddStore from '../stores/useGddStore';
import SectionEditor from '../components/SectionEditor';
import {
    LayoutDashboard,
    BookOpen,
    Gamepad2,
    User,
    Cpu,
    Palette,
    MonitorPlay,
    ArrowLeft,
    Download
} from 'lucide-react';
import styles from './Editor.module.css';

const SECTIONS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'gameplay', label: 'Gameplay', icon: Gamepad2 },
    { id: 'story', label: 'Story & World', icon: BookOpen },
    { id: 'characters', label: 'Characters', icon: User },
    { id: 'technics', label: 'Technics', icon: Cpu },
    { id: 'art', label: 'Art & Audio', icon: Palette },
    // { id: 'export', label: 'Export', icon: Download }, // Will be a separate action or bottom item
];

const Editor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { loadGdd, currentGdd } = useGddStore();
    const [activeSection, setActiveSection] = useState('overview');

    useEffect(() => {
        if (id) {
            loadGdd(id);
        }
    }, [id, loadGdd]);

    if (!currentGdd) {
        return <div className={styles.loading}>Loading Project...</div>;
    }

    return (
        <div className={styles.editorContainer}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader} onClick={() => navigate('/')}>
                    <ArrowLeft size={20} />
                    <span>Back to Dashboard</span>
                </div>

                <div className={styles.projectInfo}>
                    <h2>{currentGdd.overview.projectName}</h2>
                    <p>{currentGdd.overview.genre}</p>
                </div>

                <nav className={styles.nav}>
                    {SECTIONS.map((section) => {
                        const Icon = section.icon;
                        return (
                            <button
                                key={section.id}
                                className={`${styles.navItem} ${activeSection === section.id ? styles.active : ''}`}
                                onClick={() => setActiveSection(section.id)}
                            >
                                <Icon size={18} />
                                <span>{section.label}</span>
                            </button>
                        );
                    })}
                </nav>

                <div className={styles.sidebarFooter}>
                    <button
                        className={styles.exportBtn}
                        onClick={() => setActiveSection('export')}
                    >
                        <Download size={18} /> Export PDF
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.mainContent}>
                <header className={styles.topBar}>
                    <h1>{SECTIONS.find(s => s.id === activeSection)?.label || 'Export'}</h1>
                    <div className={styles.status}>
                        <span>Auto-saved</span>
                    </div>
                </header>

                <div className={styles.scrollArea}>
                    <SectionEditor section={activeSection} onNavigate={setActiveSection} />
                </div>
            </main>
        </div>
    );
};

export default Editor;
