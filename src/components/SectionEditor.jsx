import React from 'react';
import useGddStore from '../stores/useGddStore';
import styles from '../pages/Editor.module.css'; // Shared styles for inputs
import CharacterManager from './CharacterManager';
import RichTextEditor from './RichTextEditor';
import { useReactToPrint } from 'react-to-print';
import PrintableGdd from './PrintableGdd';
import { useRef } from 'react';

// Helper for text inputs
const TextInput = ({ label, value, handleChange, sectionName, field, placeholder, multiline = false }) => (
    <div className={styles.formGroup}>
        <label>{label}</label>
        {multiline ? (
            <textarea
                className={styles.textarea}
                value={value || ''}
                onChange={(e) => handleChange(sectionName, field, e.target.value)}
                placeholder={placeholder}
                rows={6}
            />
        ) : (
            <input
                className={styles.input}
                type="text"
                value={value || ''}
                onChange={(e) => handleChange(sectionName, field, e.target.value)}
                placeholder={placeholder}
            />
        )}
    </div>
);

const SectionEditor = ({ section, onNavigate }) => {
    const { currentGdd, updateSection } = useGddStore();
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: currentGdd.overview.projectName || 'GDD',
    });
    if (!currentGdd) return null;

    const handleChange = (sectionName, field, value) => {
        updateSection(sectionName, { [field]: value });
    };

    switch (section) {
        case 'overview':
            return (
                <div className={styles.sectionForm}>
                    <TextInput
                        label="Project Name"
                        value={currentGdd.overview.projectName}
                        sectionName="overview"
                        field="projectName"
                        handleChange={handleChange}
                    />
                    <div className={styles.row}>
                        <TextInput
                            label="Genre"
                            value={currentGdd.overview.genre}
                            sectionName="overview"
                            field="genre"
                            handleChange={handleChange}
                        />
                        <TextInput
                            label="Sub-Genre"
                            value={currentGdd.overview.subGenre}
                            sectionName="overview"
                            field="subGenre"
                            handleChange={handleChange}
                        />
                    </div>
                    <TextInput
                        label="Game Concept"
                        value={currentGdd.overview.concept}
                        sectionName="overview"
                        field="concept"
                        multiline
                        placeholder="High-level idea of the game..."
                        handleChange={handleChange}
                    />

                    <TextInput
                        label="Game Description"
                        value={currentGdd.overview.description}
                        sectionName="overview"
                        multiline
                        placeholder="Detailed description of the game..."
                        handleChange={handleChange}
                    />
                </div>
            );

        case 'gameplay':
            return (
                <div className={styles.sectionForm}>
                    <TextInput
                        label="Game Flow Summary"
                        value={currentGdd.gameplay.flowSummary}
                        sectionName="gameplay"
                        field="flowSummary"
                        multiline
                        placeholder="Describe the core loop and flow..."
                        handleChange={handleChange}
                    />
                    <TextInput
                        label="Game Objectives"
                        value={currentGdd.gameplay.objectives}
                        sectionName="gameplay"
                        field="objectives"
                        multiline
                        placeholder="What is the player trying to achieve?"
                        handleChange={handleChange}
                    />
                    <TextInput
                        label="Game Progression"
                        value={currentGdd.gameplay.progression}
                        sectionName="gameplay"
                        field="progression"
                        multiline
                        placeholder="Leveling, unlocks, difficulty curve..."
                        handleChange={handleChange}
                    />
                </div>
            );

        case 'story':
            return (
                <div className={styles.sectionForm}>
                    <div className={styles.infoBox}>
                        <p><strong>Tip:</strong> Use <code>@</code> to mention characters.</p>
                    </div>
                    <div className={styles.formGroup}>
                        <label>Main Story</label>
                        <RichTextEditor
                            value={currentGdd.story.content}
                            onChange={(val) => handleChange('story', 'content', val)}
                            placeholder="Write your story here... Type @ to mention characters."
                            onNavigate={onNavigate}
                        />
                    </div>


                    <TextInput
                        label="World Settings"
                        value={currentGdd.story.worldSettings}
                        sectionName="story"
                        field="worldSettings"
                        multiline
                        placeholder="Describe the universe, rules, and lore..."
                        handleChange={handleChange}
                    />
                    {/* Locations and Levels could be more complex lists, for now simple text areas or logic to come */}
                </div>
            );

        case 'characters':
            // We will delegate to a specialized manager
            return <CharacterManager />;

        case 'technics':
            return (
                <div className={styles.sectionForm}>
                    <div className={styles.row}>
                        <TextInput label="Physics" value={currentGdd.technics.physics} sectionName="technics" field="physics" multiline handleChange={handleChange} />
                        <TextInput label="Movement" value={currentGdd.technics.movement} sectionName="technics" field="movement" multiline handleChange={handleChange} />
                    </div>
                    <div className={styles.row}>
                        <TextInput label="Objects" value={currentGdd.technics.objects} sectionName="technics" field="objects" multiline handleChange={handleChange} />
                        <TextInput label="Actions" value={currentGdd.technics.actions} sectionName="technics" field="actions" multiline handleChange={handleChange} />
                    </div>
                    <div className={styles.row}>
                        <TextInput label="Combat" value={currentGdd.technics.combat} sectionName="technics" field="combat" multiline handleChange={handleChange} />
                        <TextInput label="Economy" value={currentGdd.technics.economy} sectionName="technics" field="economy" multiline handleChange={handleChange} />
                    </div>
                    <div className={styles.row}>
                        <TextInput label="AI" value={currentGdd.technics.ai} sectionName="technics" field="ai" multiline handleChange={handleChange} />
                        <TextInput label="Development" value={currentGdd.technics.development} sectionName="technics" field="development" multiline handleChange={handleChange} />
                    </div>
                </div>
            );

        case 'art':
            return (
                <div className={styles.sectionForm}>
                    <TextInput
                        label="Game Look & Feel"
                        value={currentGdd.art.lookAndFeel}
                        sectionName="art"
                        field="lookAndFeel"
                        multiline
                        placeholder="Visual style, atmosphere, color palette..."
                        handleChange={handleChange}
                    />
                    <TextInput
                        label="Visual Effects"
                        value={currentGdd.art.visualEffects}
                        sectionName="art"
                        field="visualEffects"
                        multiline
                        handleChange={handleChange}
                    />
                    <TextInput
                        label="Audio"
                        value={currentGdd.art.audio}
                        sectionName="art"
                        field="audio"
                        multiline
                        placeholder="Music, SFX, Voice over..."
                        handleChange={handleChange}
                    />
                </div>
            );

        case 'export':
            return (
                <div className={styles.sectionForm}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2>Export GDD</h2>
                        <button type="button" onClick={handlePrint} className={styles.submitBtn}>
                            Download / Print PDF
                        </button>
                    </div>

                    <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
                        Below is a preview of your document. Click the button above to save as PDF.
                    </p>

                    <div className={styles.printPreviewWrapper}>
                        <PrintableGdd ref={componentRef} />
                    </div>
                </div>
            );

        default:
            return <div>Section not found</div>;
    }
};

export default SectionEditor;
