import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Copy, FileText, Calendar } from 'lucide-react';
import useGddStore from '../stores/useGddStore';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const { gdds, createGdd, deleteGdd } = useGddStore();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [projectName, setProjectName] = useState('');
    const [genre, setGenre] = useState('');
    const [subGenre, setSubGenre] = useState('');

    const handleCreate = (e) => {
        e.preventDefault();
        if (!projectName.trim()) return;

        const newId = createGdd(projectName, genre, subGenre);
        setIsModalOpen(false);
        navigate(`/editor/${newId}`);

        // Reset form
        setProjectName('');
        setGenre('');
        setSubGenre('');
    };

    const handleDelete = (e, id) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this GDD? This action cannot be undone.')) {
            deleteGdd(id);
        }
    };

    const handleCardClick = (id) => {
        navigate(`/editor/${id}`);
    };

    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className={styles.dashboardContainer}>
            <header className={styles.header}>
                <h1>SK GDD <span className={styles.subtitle}>Game Design Document Creator</span></h1>
                <button className={styles.createBtn} onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} /> New Project
                </button>
            </header>

            <main className={styles.grid}>
                {/* Create New Card (Visual Shortcut) */}
                <div className={`${styles.card} ${styles.createCard}`} onClick={() => setIsModalOpen(true)}>
                    <div className={styles.createContent}>
                        <div className={styles.iconCircle}>
                            <Plus size={32} />
                        </div>
                        <h3>Create New GDD</h3>
                    </div>
                </div>

                {/* Project Cards */}
                {gdds.map((gdd) => (
                    <div key={gdd.id} className={styles.card} onClick={() => handleCardClick(gdd.id)}>
                        <div className={styles.cardIcon}>
                            <FileText size={40} />
                        </div>
                        <div className={styles.cardContent}>
                            <h3>{gdd.overview.projectName}</h3>
                            <div className={styles.meta}>
                                <Calendar size={14} />
                                <span>{formatDate(gdd.lastModified)}</span>
                            </div>
                        </div>
                        <div className={styles.cardActions}>
                            <button
                                className={styles.iconBtn}
                                title="Delete"
                                onClick={(e) => handleDelete(e, gdd.id)}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </main >

            {/* Create Modal */}
            {
                isModalOpen && (
                    <div className={styles.modalOverlay}>
                        <div className={styles.modal}>
                            <h2>Create New Project</h2>
                            <form onSubmit={handleCreate}>
                                <div className={styles.formGroup}>
                                    <label>Project Name <span className={styles.required}>*</span></label>
                                    <input
                                        type="text"
                                        value={projectName}
                                        onChange={(e) => setProjectName(e.target.value)}
                                        placeholder="e.g. Project Odyssey"
                                        required
                                        autoFocus
                                    />
                                </div>

                                <div className={styles.row}>
                                    <div className={styles.formGroup}>
                                        <label>Genre</label>
                                        <input
                                            type="text"
                                            value={genre}
                                            onChange={(e) => setGenre(e.target.value)}
                                            placeholder="e.g. RPG"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Sub-Genre</label>
                                        <input
                                            type="text"
                                            value={subGenre}
                                            onChange={(e) => setSubGenre(e.target.value)}
                                            placeholder="e.g. Turn-based"
                                        />
                                    </div>
                                </div>

                                <div className={styles.modalActions}>
                                    <button type="button" className={styles.cancelBtn} onClick={() => setIsModalOpen(false)}>Cancel</button>
                                    <button type="submit" className={styles.submitBtn}>Create GDD</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }
        </div >
    );
};

export default Dashboard;
