# Responsive Image Gallery - Day 32

A simple and elegant responsive image gallery with lightbox functionality.

## Features

- 🖼️ **Responsive Grid Layout**: Automatically adjusts to different screen sizes
- 🔍 **Lightbox View**: Click any image to view in full-screen mode
- ⌨️ **Keyboard Navigation**: Use arrow keys to navigate, Escape to close
- 📱 **Mobile Friendly**: Fully responsive design for all devices
- 🎨 **Elegant Design**: Clean black theme with smooth animations
- ⚡ **Lazy Loading**: Images load efficiently for better performance
- 🎯 **Image Counter**: Shows current image position in the gallery

## Usage

1. Open `index.html` in your web browser
2. Browse the gallery grid
3. Click any image to open it in lightbox mode
4. Use arrow buttons or keyboard arrows to navigate
5. Click outside the image or press Escape to close

## Controls

- **Click Image**: Open in lightbox
- **Left/Right Arrows**: Navigate between images
- **Escape Key**: Close lightbox
- **Close Button (×)**: Close lightbox
- **Previous/Next Buttons**: Navigate images

## Technologies Used

- HTML5
- CSS3 (Grid Layout, Flexbox, Animations)
- JavaScript (ES6+)
- Unsplash API (for sample images)

## Customization

To add your own images, modify the `images` array in `script.js`:

```javascript
this.images = [
    {
        src: 'your-image-url.jpg',
        title: 'Your Image Title',
        alt: 'Image description'
    },
    // Add more images...
];
```

## Responsive Breakpoints

- **Desktop**: 4+ columns (min 280px per item)
- **Tablet**: 3 columns (min 240px per item)
- **Mobile**: 2 columns (min 180px per item)
- **Small Mobile**: 2 columns (min 150px per item)

## File Structure

```
responsive-image-gallery/
├── index.html      # Main HTML structure
├── styles.css      # Responsive styling and animations
├── script.js       # Gallery functionality and lightbox
└── README.md       # Documentation
```

## Features Explained

### Responsive Grid
- Uses CSS Grid with `auto-fill` and `minmax()` for automatic responsiveness
- Adapts column count based on available space
- Maintains aspect ratio with `aspect-ratio: 1`

### Lightbox
- Full-screen overlay for viewing images
- Smooth fade-in animations
- Navigation controls with hover effects
- Image counter and title display

### Performance
- Lazy loading for images
- Efficient event handling
- Smooth transitions and animations

---

**Day 32 of 100 Days of Code Challenge**

