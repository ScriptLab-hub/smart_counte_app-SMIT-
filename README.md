# Smart Counter

## Project Overview
This project is a sophisticated, interactive counter application built with React, Vite, and Tailwind CSS. It features a modern dark UI, history tracking with pagination, and a responsive layout.

## Tech Stack & Design Choices

### Core Framework
- **React (v19)**: Used for its component-based architecture and robust state management via Hooks.
- **Vite**: Chosen as the build tool for its lightning-fast hot module replacement (HMR) and optimized build performance.
- **TypeScript**: Used throughout to ensure type safety, better developer experience, and fewer runtime errors.

### Styling
- **Tailwind CSS**: Utilized for utility-first styling. It allows for rapid UI development, consistent design tokens (colors, spacing), and built-in responsiveness.
- **Custom CSS**: Minimal custom CSS was used (in `index.css`) specifically for customizing scrollbars to match the dark theme.

---

## File Structure & Logic Breakdown

### 1. `index.html`
- **Purpose**: The entry point of the application.
- **Font**: Imported 'Inter' from Google Fonts for a clean, modern look.
- **Global Styles**: Contains CSS for the custom scrollbar in the history sidebar.

### 2. `index.tsx`
- **Purpose**: React application entry point.
- **Logic**: Mounts the `App` component to the DOM.

### 3. `App.tsx` (The Brain)
This is the main container component that orchestrates the application.
- **State Management**:
  - `count`: Tracks the current number.
  - `step`: Tracks the increment/decrement value (default is 1).
  - `history`: An array of `HistoryItem` objects tracking every action.
- **Key Logic**:
  - `addToHistory`: Adds a new action to the start of the array and limits the total history to 50 items to save memory.
  - `handleIncrement`/`handleDecrement`: Updates count and history. Wrapped in `useCallback` for performance.
  - **Keyboard Shortcuts**: A `useEffect` hook listens for 'ArrowUp', 'ArrowDown', '+', and '-' keys to allow controlling the counter without a mouse.
- **Layout**: It uses a responsive Flexbox layout that shows the counter on top (or left) and history on the bottom (or right) depending on screen size.

### 4. `components/HistoryLog.tsx` (The Sidebar)
This component handles the display of user actions.
- **Pagination Logic ("See More")**:
  - **State**: Uses a local `visibleCount` state initialized to **10**.
  - **Slicing**: It only renders `history.slice(0, visibleCount)`.
  - **Interaction**: The "See More" button appears only when there are more items than currently visible. Clicking it adds 10 to `visibleCount`.
  - **Sticky UI**: The container has a fixed height (or flex-fill) with `overflow-y-auto`. This ensures that expanding the list scrolls *inside* the sidebar and **does not** push the main counter screen out of view.
  - **Reset**: When history is cleared, a `useEffect` resets the `visibleCount` back to 10.

### 5. `components/Button.tsx`
- **Purpose**: A reusable UI component.
- **Why**: Instead of writing Tailwind classes repeatedly, this component standardizes button styles (Primary, Secondary, Danger, Outline) across the app.

### 6. `types.ts`
- **Purpose**: TypeScript definitions.
- **Content**:
  - `ActionType` Enum: Ensures we only use valid action names ('INCREMENT', 'DECREMENT', etc.).
  - `HistoryItem` Interface: Defines the shape of a history object (id, timestamp, values).

---

## How to Use
1. **Counter**: Use the **+** and **-** buttons (or keyboard keys) to change the count.
2. **Step**: Change the "Step Size" input to increment/decrement by larger numbers (e.g., 5 or 10).
3. **History**: Watch the sidebar populate. After 10 items, click **"See More"** to load the next 10.
