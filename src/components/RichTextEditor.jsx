import React, { useState, useRef, useEffect } from 'react';
import useGddStore from '../stores/useGddStore';
import styles from './RichTextEditor.module.css';

const RichTextEditor = ({ value, onChange, placeholder, onNavigate }) => {
    const { currentGdd } = useGddStore();
    const characters = currentGdd?.characters || [];

    const editorRef = useRef(null);
    const [showMentions, setShowMentions] = useState(false);
    const [mentionQuery, setMentionQuery] = useState('');
    const [popupPos, setPopupPos] = useState({ top: 0, left: 0 });
    const [hoveredChar, setHoveredChar] = useState(null);
    const [hoverPos, setHoverPos] = useState({ top: 0, left: 0 });

    // Sanitize/Initialize content
    // We assume 'value' is HTML string. If it's plain text from old versions, we might want to wrap it.
    // For simplicity, we dump it in. ensuring it updates only when necessary is tricky with contentEditable.
    // We'll use a ref to track if we should update DOM to avoid cursor jumps.
    const isLocked = useRef(false);

    useEffect(() => {
        if (editorRef.current && value !== editorRef.current.innerHTML && !isLocked.current) {
            editorRef.current.innerHTML = value || '';
        }
    }, [value]);

    const handleInput = (e) => {
        const content = e.target.innerHTML;
        isLocked.current = true;
        onChange(content);
        isLocked.current = false;

        checkMentionTrigger();
    };

    const checkMentionTrigger = () => {
        const selection = window.getSelection();
        if (!selection.rangeCount) return;

        const range = selection.getRangeAt(0);
        const textNode = range.startContainer;

        if (textNode.nodeType === Node.TEXT_NODE) {
            const text = textNode.textContent;
            const cursorPos = range.startOffset;
            const textBefore = text.slice(0, cursorPos);

            // Regex to match @word at end
            const match = textBefore.match(/@(\w*)$/);

            if (match) {
                const query = match[1];
                setMentionQuery(query);

                // Calculate position
                const rect = range.getBoundingClientRect();
                // Relative to viewport, but our popup is fixed/absolute. 
                // Let's use absolute positioning relative to the nearest positioned ancestor (container)
                // We might need the container's rect to offset.
                const containerRect = editorRef.current.getBoundingClientRect();

                setPopupPos({
                    top: rect.bottom - containerRect.top + editorRef.current.scrollTop + 5,
                    left: rect.left - containerRect.left
                });
                setShowMentions(true);
            } else {
                setShowMentions(false);
            }
        } else {
            setShowMentions(false);
        }
    };

    const insertMention = (char) => {
        // We need to restore selection because clicking the popup lost it
        // Actually, we can just replace the text node content utilizing the 'mentionQuery' length
        // This is the tricky part of contentEditable.

        // Simpler approach: Document.execCommand (deprecated but works) or Range manipulation.
        // Let's try Range manipulation which is cleaner.

        const selection = window.getSelection();
        // The selection might be lost or somewhere else if we clicked the div. 
        // But usually checkMentionTrigger ran last.
        // Wait, if we click the popup item, focus is lost from editor.
        // We need to keep track of the range when we showed the popup? 
        // Yes, let's just re-find the @ match since we know it exists.

        // Actually, simpler: Focus editor, then find the text node again?
        editorRef.current.focus();

        const selection2 = window.getSelection();
        const range = selection2.getRangeAt(0);
        const textNode = range.startContainer;

        // This assumes user didn't move cursor.
        if (textNode.nodeType === Node.TEXT_NODE) {
            const text = textNode.textContent;
            const match = text.match(/@(\w*)$/); // Match at end or near cursor
            // This is brittle. 
            // Better: when regex matches in checkMentionTrigger, save the range.
        }

        // Let's assume the cursor is still at the end of @name
        // We will replace the last few chars.

        // Make the span
        const alignClass = `mention${char.alignment}`; // mentionGood, mentionNeutral, ...
        const span = document.createElement('span');
        span.className = `${styles.mention} ${styles[alignClass]}`;
        span.contentEditable = false; // Treat as a block
        span.innerText = `@${char.name}`;
        span.dataset.charId = char.id;

        // Insert
        // We delete the @query part
        // range.setStart(textNode, range.endOffset - (mentionQuery.length + 1));
        // range.deleteContents();
        // range.insertNode(span);

        // But doing this reliably across browsers is hard.
        // Hack: Use execCommand 'insertHTML' which handles splitting nodes.
        // We need to select the @query part first.

        const text = textNode.textContent;
        const index = text.lastIndexOf('@' + mentionQuery);
        if (index !== -1) {
            range.setStart(textNode, index);
            range.setEnd(textNode, index + mentionQuery.length + 1);
            selection2.removeAllRanges();
            selection2.addRange(range);

            // Create HTML string
            const html = `<span class="${styles.mention} ${styles[alignClass]}" data-char-id="${char.id}" contenteditable="false">@${char.name}</span>&nbsp;`;
            document.execCommand('insertHTML', false, html);
        }

        setShowMentions(false);
        // Update state
        isLocked.current = true;
        onChange(editorRef.current.innerHTML);
        isLocked.current = false;
    };

    // Handling Hover
    const handleMouseOver = (e) => {
        if (e.target.classList.contains(styles.mention)) {
            const charId = e.target.dataset.charId;
            const char = characters.find(c => c.id === charId);
            if (char) {
                const rect = e.target.getBoundingClientRect();
                const containerRect = editorRef.current.getBoundingClientRect();
                setHoverPos({
                    top: rect.bottom - containerRect.top + editorRef.current.scrollTop + 5,
                    left: rect.left - containerRect.left
                });
                setHoveredChar(char);
            }
        }
    };

    const handleMouseOut = (e) => {
        if (e.target.classList.contains(styles.mention)) {
            // Delay hiding to allow moving to the card? 
            // For now instant hide is safer to avoid stuck cards.
            setHoveredChar(null);
        }
    };

    // Handling Click
    const handleClick = (e) => {
        if (e.target.classList.contains(styles.mention)) {
            if (onNavigate) {
                onNavigate('characters');
            }
        }
    };

    const filteredChars = characters.filter(c =>
        c.name.toLowerCase().includes(mentionQuery.toLowerCase())
    );

    return (
        <div className={styles.container}>
            <div
                ref={editorRef}
                className={styles.editor}
                contentEditable
                onInput={handleInput}
                onKeyDown={(e) => { if (e.key === 'Enter') document.execCommand('insertLineBreak'); }} // Prevent div creation on enter sometimes
                onMouseOver={handleMouseOver}
                onMouseOut={handleMouseOut}
                onClick={handleClick}
                spellCheck={false}
                data-placeholder={placeholder}
            />

            {!value && <div className={styles.placeholder}>{placeholder}</div>}

            {showMentions && filteredChars.length > 0 && (
                <div className={styles.mentionPopup} style={{ top: popupPos.top, left: popupPos.left }}>
                    {filteredChars.map(char => (
                        <div
                            key={char.id}
                            className={styles.mentionItem}
                            onMouseDown={(e) => { e.preventDefault(); insertMention(char); }} // MouseDown prompts before blur
                        >
                            {char.thumbnail ? (
                                <img src={char.thumbnail} alt="" className={styles.thumb} />
                            ) : (
                                <div className={styles.thumbPlaceholder}>{char.name[0]}</div>
                            )}
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{char.name}</span>
                                <span style={{ fontSize: '0.7rem', color: '#aaa' }}>{char.alignment}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {hoveredChar && (
                <div className={styles.hoverCard} style={{ top: hoverPos.top, left: hoverPos.left }}>
                    <div className={styles.cardHeader}>
                        {hoveredChar.thumbnail ? (
                            <img src={hoveredChar.thumbnail} alt="" className={styles.cardThumb} />
                        ) : (
                            <div className={`${styles.thumbPlaceholder} ${styles.cardThumb}`} style={{ fontSize: '1.5rem' }}>{hoveredChar.name[0]}</div>
                        )}
                        <div className={styles.cardInfo}>
                            <h4>{hoveredChar.name}</h4>
                            <span className={styles.cardRole}>{hoveredChar.role || 'Unknown'}</span>
                            <span className={`${styles.cardBadge} ${styles[`badge${hoveredChar.alignment}`]}`}>
                                {hoveredChar.alignment}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RichTextEditor;
