# Enhancement: Rich Text Character Mentions

## Goal Description
Enhance the Story Editor to support rich character mentions. Instead of plain text, mentions ("@CharacterName") will be rendered as colored interactive elements based on the character's alignment (Good/Neutral/Bad). Mentions will show a hover card with details and clicking them will navigate to the Character's section.

## User Review Required
> [!IMPORTANT]
> This change requires a complete rewrite of the `RichTextEditor` component from a `<textarea>` to a `contentEditable` `<div>`. This is complex and may have minor quirks with cursor positioning initially, but provides the requested functionality.

## Proposed Changes

### Components

#### [MODIFY] [RichTextEditor.jsx](file:///C:/Users/SemihKubilay/.gemini/antigravity/scratch/sk-gdd/src/components/RichTextEditor.jsx)
- Replace `<textarea>` with a custom `ContentEditable` implementation.
- Implement specialized rendering for mention spans:
    - `.mention-good` (Green)
    - `.mention-neutral` (Gray)
    - `.mention-bad` (Red)
- Implement `HoverCard` popup showing character thumbnail, name, role, and alignment.
- Add `onClick` handler to mentions to trigger navigation.

#### [MODIFY] [RichTextEditor.module.css](file:///C:/Users/SemihKubilay/.gemini/antigravity/scratch/sk-gdd/src/components/RichTextEditor.module.css)
- Add styles for `.editor` (contentEditable container).
- Add styles for `.mention`, `.mention-good`, `.mention-neutral`, `.mention-bad`.
- Add styles for `.hoverCard`.

#### [MODIFY] [SectionEditor.jsx](file:///C:/Users/SemihKubilay/.gemini/antigravity/scratch/sk-gdd/src/components/SectionEditor.jsx)
- Accept `onNavigate` prop.
- Pass `onNavigate` to `RichTextEditor`.

#### [MODIFY] [Editor.jsx](file:///C:/Users/SemihKubilay/.gemini/antigravity/scratch/sk-gdd/src/pages/Editor.jsx)
- Pass `setActiveSection` as `onNavigate` prop to `SectionEditor`.

## Verification Plan

### Manual Verification
1.  **Mentioning**: Type "@" in the Story editor. Select a character.
2.  **Visuals**: Verify the inserted text is a colored block corresponding to the character's alignment.
3.  **Hover**: Hover over the mention. Verify a detail card appears with correct info.
4.  **Click**: Click the mention. Verify the app switches to the "Characters" tab.
