# Floor Planner App

A simple, mobile and iPad-friendly floor planner application that lets you design room layouts with furniture, doors, and windows.

## Features

- **Room Drawing**: Create custom room outlines by tapping points on the canvas
- **Doors & Windows**: Add doors and windows to your floor plan
- **Furniture**: Choose from 6 furniture types (sofa, chair, table, bed, desk, cabinet)
- **Drag & Drop**: Move any item around the room to find the perfect layout
- **Touch-Friendly**: Works seamlessly on mobile devices, tablets, and desktops
- **Responsive Design**: Adapts to different screen sizes

## How to Use

### 1. Open the App
Simply open `index.html` in a web browser on your mobile device, iPad, or desktop.

### 2. Draw a Room
- The **Room** tool is selected by default
- Tap anywhere on the canvas to add corner points
- Continue adding points to create your room shape
- When you have at least 3 points, tap the first point (red circle) to close the room

### 3. Add Doors
- Tap the **Door** button (🚪) in the toolbar
- Tap anywhere on or near the walls to place doors
- Doors show as brown rectangles with an arc indicating the swing direction

### 4. Add Windows
- Tap the **Window** button (🪟) in the toolbar
- Tap anywhere on or near the walls to place windows
- Windows appear as light blue rectangles with a divider

### 5. Add Furniture
- Tap the **Furniture** button (🛋️) in the toolbar
- Select a furniture type from the panel that appears:
  - Sofa (purple, 120x60)
  - Chair (orange, 50x50)
  - Table (gray, 100x100)
  - Bed (blue, 140x100)
  - Desk (teal, 120x60)
  - Cabinet (red, 80x40)
- Tap inside the room to place the selected furniture

### 6. Move Items
- Tap the **Move** button (👆) in the toolbar
- Tap and drag any door, window, or furniture item to reposition it
- Works with both mouse and touch gestures

### 7. Clear Everything
- Tap the **Clear** button (🗑️) to start over
- Confirms before clearing to prevent accidental deletion

## Tips

- The grid in the background helps with alignment
- Items snap to where you tap/click for easy placement
- All furniture items are labeled for easy identification
- The info panel at the bottom provides context-sensitive instructions
- Works offline - no internet connection required

## Technical Details

- **Pure Vanilla JavaScript**: No frameworks required
- **HTML5 Canvas**: Hardware-accelerated rendering
- **Responsive CSS**: Mobile-first design
- **Touch Events**: Full touch and mouse support
- **No Dependencies**: Self-contained application

## Browser Support

Works on all modern browsers:
- iOS Safari (iPhone/iPad)
- Chrome (Android/Desktop)
- Firefox
- Safari (macOS)
- Edge

## File Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # Responsive styling
├── app.js          # Floor planner logic
└── README.md       # Documentation
```

## Future Enhancements

Potential improvements:
- Rotate furniture items
- Custom furniture dimensions
- Save/load floor plans
- Export to image
- Measurement tools
- Multiple rooms
- Undo/redo functionality

---

Enjoy planning your room layout!
