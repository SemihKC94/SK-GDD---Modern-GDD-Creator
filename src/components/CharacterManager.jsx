import React, { useState } from 'react';
import { Plus, X, Upload, MoreHorizontal, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import useGddStore from '../stores/useGddStore';
import styles from './CharacterManager.module.css';

const CharacterManager = () => {
    const { currentGdd, updateCharacter, deleteCharacter } = useGddStore(); // Add deleteCharacter destructuring
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState(null); // If null, it's new

    const initialCharState = {
        id: '',
        name: '',
        thumbnail: '',
        attributes: '',
        alignment: 'Neutral',
        role: '',
        impact: '',
    };


    // ... (lines 9-49 unchanged)

    const handleAddNew = () => {
        setEditData({ ...initialCharState, id: uuidv4() });
        setIsEditing(true);
    };

    const handleEdit = (char) => {
        setEditData({ ...char });
        setIsEditing(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        updateCharacter(editData);
        setIsEditing(false);
        setEditData(null);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setEditData(prev => ({ ...prev, thumbnail: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDelete = (charId) => {
        if (window.confirm('Are you sure you want to delete this character?')) {
            deleteCharacter(charId);
            setIsEditing(false); // Close edit mode if we were editing
            setEditData(null);
        }
    };








    if (isEditing) {
        return (
            <div className={styles.editContainer}>
                <h3>{editData.name ? 'Edit Character' : 'New Character'}</h3>
                <form onSubmit={handleSave} className={styles.form}>
                    <div className={styles.topRow}>
                        <div className={styles.imageUpload}>
                            {editData.thumbnail ? (
                                <img src={editData.thumbnail} alt="Preview" className={styles.preview} />
                            ) : (
                                <div className={styles.placeholder}>No Image</div>
                            )}
                            <label className={styles.uploadBtn}>
                                <Upload size={14} /> Upload Art
                                <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
                            </label>
                        </div>

                        <div className={styles.mainFields}>
                            <div className={styles.formGroup}>
                                <label>Name</label>
                                <input
                                    required
                                    value={editData.name}
                                    onChange={e => setEditData({ ...editData, name: e.target.value })}
                                    placeholder="Character Name"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Role (NPC Task)</label>
                                <input
                                    value={editData.role}
                                    onChange={e => setEditData({ ...editData, role: e.target.value })}
                                    placeholder="e.g. Healer, Quest Giver"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Alignment</label>
                                <select
                                    value={editData.alignment}
                                    onChange={e => setEditData({ ...editData, alignment: e.target.value })}
                                >
                                    <option value="Good">Good</option>
                                    <option value="Neutral">Neutral</option>
                                    <option value="Bad">Evil/Bad</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Attributes / Features</label>
                        <textarea
                            value={editData.attributes}
                            onChange={e => setEditData({ ...editData, attributes: e.target.value })}
                            placeholder="Physical traits, skills, personality..."
                            rows={3}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Impact on Story</label>
                        <textarea
                            value={editData.impact}
                            onChange={e => setEditData({ ...editData, impact: e.target.value })}
                            placeholder="How do they affect the plot?"
                            rows={3}
                        />
                    </div>

                    <div className={styles.actions}>
                        <button type="button" className={styles.cancelBtn} onClick={() => setIsEditing(false)}>Cancel</button>
                        {editData.id && currentGdd.characters.find(c => c.id === editData.id) && (
                            <button
                                type="button"
                                className={styles.deleteBtn} // We might need to add this style or reused cancelBtn with different color
                                style={{ backgroundColor: '#ef4444', color: 'white', marginRight: 'auto' }}
                                onClick={() => handleDelete(editData.id)}
                            >
                                <Trash2 size={16} /> Delete
                            </button>
                        )}
                        <button type="submit" className={styles.saveBtn}>Save Character</button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2>Characters</h2>
                <button onClick={handleAddNew} className={styles.addBtn}>
                    <Plus size={18} /> Add Character
                </button>
            </div>

            <div className={styles.grid}>
                {currentGdd.characters && currentGdd.characters.map((char) => (
                    <div key={char.id} className={styles.charCard} onClick={() => handleEdit(char)}>
                        <div
                            className={styles.charImage}
                            style={{ backgroundImage: char.thumbnail ? `url(${char.thumbnail})` : 'none' }}
                        >
                            {!char.thumbnail && <User size={32} opacity={0.5} />}
                        </div>
                        <div className={styles.charInfo}>
                            <h4>{char.name}</h4>
                            <span className={styles.role}>{char.role || 'Unknown Role'}</span>
                            <span className={`${styles.badge} ${styles[char.alignment.toLowerCase()]}`}>
                                {char.alignment}
                            </span>
                        </div>
                    </div>
                ))}

                {(!currentGdd.characters || currentGdd.characters.length === 0) && (
                    <div className={styles.emptyState}>
                        <p>No characters yet. Create one to mention in your story!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

// Import User icon simply for fallback
import { User } from 'lucide-react';

export default CharacterManager;
