import React, { forwardRef } from 'react';
import useGddStore from '../stores/useGddStore';
import styles from './PrintableGdd.module.css';

const PrintableGdd = forwardRef((props, ref) => {
    const { currentGdd } = useGddStore();

    if (!currentGdd) return null;

    return (
        <div ref={ref} className={styles.printContainer}>
            {/* Title Page */}
            <div className={styles.titlePage}>
                <h1 className={styles.projectTitle}>{currentGdd.overview.projectName}</h1>
                <div className={styles.metaInfo}>
                    <p className={styles.genre}>{currentGdd.overview.genre} {currentGdd.overview.subGenre && `• ${currentGdd.overview.subGenre}`}</p>
                    <p className={styles.date}>Last Updated: {new Date(currentGdd.lastModified).toLocaleDateString()}</p>
                </div>
            </div>

            <div className={styles.pageBreak} />

            {/* Overview */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>1. Game Overview</h2>
                {currentGdd.overview.concept && (
                    <div className={styles.block}>
                        <h3>Game Concept</h3>
                        <p>{currentGdd.overview.concept}</p>
                    </div>
                )}
                {currentGdd.overview.description && (
                    <div className={styles.block}>
                        <h3>Description</h3>
                        <p>{currentGdd.overview.description}</p>
                    </div>
                )}
            </section>

            {/* Gameplay */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>2. Gameplay</h2>
                <div className={styles.block}>
                    <h3>Flow Summary</h3>
                    <p>{currentGdd.gameplay.flowSummary || 'N/A'}</p>
                </div>
                <div className={styles.block}>
                    <h3>Objectives</h3>
                    <p>{currentGdd.gameplay.objectives || 'N/A'}</p>
                </div>
                <div className={styles.block}>
                    <h3>Progression</h3>
                    <p>{currentGdd.gameplay.progression || 'N/A'}</p>
                </div>
            </section>

            {/* Story */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>3. Story & World</h2>
                <div className={styles.block}>
                    <h3>Main Story</h3>
                    <div
                        className={styles.longText}
                        dangerouslySetInnerHTML={{ __html: currentGdd.story.content || 'N/A' }}
                    />
                </div>
                <div className={styles.block}>
                    <h3>World Settings</h3>
                    <p>{currentGdd.story.worldSettings || 'N/A'}</p>
                </div>
            </section>

            {/* Characters */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>4. Characters</h2>
                <div className={styles.charGrid}>
                    {currentGdd.characters.map((char, index) => (
                        <div key={index} className={styles.charCard}>
                            {char.thumbnail && (
                                <img src={char.thumbnail} alt={char.name} className={styles.charImg} />
                            )}
                            <div className={styles.charContent}>
                                <h4>{char.name}</h4>
                                <span className={styles.charRole}>{char.role} • {char.alignment}</span>
                                <p className={styles.charAttr}><strong>Attributes:</strong> {char.attributes}</p>
                                <p className={styles.charAttr}><strong>Impact:</strong> {char.impact}</p>
                            </div>
                        </div>
                    ))}
                    {currentGdd.characters.length === 0 && <p>No characters defined.</p>}
                </div>
            </section>

            {/* Technics */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>5. Technical Design</h2>
                <div className={styles.twoCol}>
                    <div className={styles.block}>
                        <h3>Physics</h3>
                        <p>{currentGdd.technics.physics || '-'}</p>
                    </div>
                    <div className={styles.block}>
                        <h3>Movement</h3>
                        <p>{currentGdd.technics.movement || '-'}</p>
                    </div>
                    <div className={styles.block}>
                        <h3>AI</h3>
                        <p>{currentGdd.technics.ai || '-'}</p>
                    </div>
                    <div className={styles.block}>
                        <h3>Combat</h3>
                        <p>{currentGdd.technics.combat || '-'}</p>
                    </div>
                </div>
                <div className={styles.block}>
                    <h3>Development Stack</h3>
                    <p>{currentGdd.technics.development || '-'}</p>
                </div>
            </section>

            {/* Art */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>6. Art & Audio</h2>
                <div className={styles.block}>
                    <h3>Look & Feel</h3>
                    <p>{currentGdd.art.lookAndFeel || 'N/A'}</p>
                </div>
                <div className={styles.block}>
                    <h3>Audio</h3>
                    <p>{currentGdd.art.audio || 'N/A'}</p>
                </div>
            </section>
        </div>
    );
});

export default PrintableGdd;
