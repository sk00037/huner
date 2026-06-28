# 🖼️ Hero Section Images Setup Guide

## 📁 Folder Structure

Your project should have this structure:

```
hunar-website/
├── index.html
├── styles.css
├── script.js
├── hero section images/
│   ├── image1.png
│   ├── image2.png
│   ├── image3.png
│   ├── image4.png
│   ├── image5.png
│   └── image6.png
└── README.md
```

## 🎯 Image Requirements

### Image Specifications
- **Format**: PNG, JPG, or WebP
- **Recommended Size**: 1920x1080px (Full HD)
- **Aspect Ratio**: 16:9
- **File Size**: Optimized (< 500KB per image)
- **Quality**: High quality, sharp images

### Image Content Guidelines
1. **image1.png** - Main hero image (ROZA - ROOTED IN COMFORT)
   - Should feature your main product/model
   - Professional photography
   - Good lighting

2. **image2.png** - New Collection
   - Showcase new arrivals
   - Bright, inviting

3. **image3.png** - Handcrafted/Artisan
   - Show craftsmanship
   - Detail shots

4. **image4.png** - Sale/Promotional
   - Eye-catching
   - Vibrant colors

5. **image5.png** - Basics/Essentials
   - Clean, minimal
   - Lifestyle shots

6. **image6.png** - Exclusive/Limited Edition
   - Premium feel
   - Elegant composition

## 📝 How to Add Images

### Step 1: Create Folder
1. In your project root directory, create a folder named: `hero section images`
2. Make sure the folder name is exactly as shown (with space)

### Step 2: Add Images
1. Copy your 6 images into the `hero section images` folder
2. Rename them exactly as:
   - `image1.png`
   - `image2.png`
   - `image3.png`
   - `image4.png`
   - `image5.png`
   - `image6.png`

### Step 3: Test
1. Open `index.html` in your browser
2. The hero slider should now show your images
3. Navigate through slides using arrows or dots

## 🎨 Image Optimization Tips

### Before Adding Images:
1. **Resize**: Use 1920x1080px or 1600x900px
2. **Compress**: Use tools like:
   - TinyPNG (https://tinypng.com/)
   - Squoosh (https://squoosh.app/)
   - ImageOptim (Mac)
3. **Format**: 
   - Use WebP for best compression
   - JPG for photos (80-85% quality)
   - PNG for graphics with transparency

### Optimization Tools:
```bash
# Using ImageMagick (if installed)
convert input.jpg -resize 1920x1080 -quality 85 output.jpg

# Using online tools
- TinyPNG: https://tinypng.com/
- Compressor.io: https://compressor.io/
```

## 🔧 Troubleshooting

### Images Not Showing?

**Check 1: Folder Name**
- Folder must be named exactly: `hero section images` (with space)
- Case-sensitive on some systems

**Check 2: File Names**
- Files must be named: `image1.png`, `image2.png`, etc.
- Check file extensions (.png, .jpg, .jpeg)

**Check 3: File Path**
- Images should be in the same directory as `index.html`
- Path structure: `./hero section images/image1.png`

**Check 4: Browser Console**
- Open browser DevTools (F12)
- Check Console for errors
- Look for 404 errors (file not found)

### Different Image Format?

If your images are JPG instead of PNG, update the HTML:

```html
<!-- Change from .png to .jpg -->
<div class="slide-content" style="background-image: url('hero section images/image1.jpg');">
```

### Different Folder Name?

If you want to use a different folder name (e.g., `images` or `assets`):

1. Update all image paths in `index.html`:
```html
<!-- Change folder name -->
<div class="slide-content" style="background-image: url('images/image1.png');">
```

## 🎯 Current Implementation

### HTML Structure
```html
<div class="slide active">
    <div class="slide-content" style="background-image: url('hero section images/image1.png');">
        <div class="slide-overlay"></div>
        <div class="hero-content">
            <!-- Text content -->
        </div>
    </div>
</div>
```

### CSS Styling
```css
.slide-content {
    background-size: cover;      /* Image covers entire area */
    background-position: center; /* Centered positioning */
    background-repeat: no-repeat; /* No tiling */
}

.slide-overlay {
    background: rgba(0, 0, 0, 0.35); /* 35% dark overlay */
}
```

## 📱 Responsive Behavior

Images automatically adapt to different screen sizes:

- **Desktop**: Full 1920x1080 display
- **Tablet**: Scaled proportionally
- **Mobile**: Cropped to fit, centered
- **All Devices**: Maintains aspect ratio

## 🎨 Customization

### Adjust Overlay Darkness
In `styles.css`, find `.slide-overlay`:
```css
.slide-overlay {
    background: rgba(0, 0, 0, 0.35); /* Change 0.35 to 0.2-0.6 */
}
```

### Change Image Position
In `styles.css`, find `.slide-content`:
```css
.slide-content {
    background-position: center; /* Options: top, bottom, left, right */
}
```

### Adjust Image Zoom
```css
.slide-content {
    background-size: cover; /* Options: cover, contain, 100% */
}
```

## ✅ Checklist

Before going live, ensure:

- [ ] All 6 images are added
- [ ] Images are optimized (< 500KB each)
- [ ] Images are properly sized (1920x1080px)
- [ ] Folder name is correct: `hero section images`
- [ ] File names are correct: `image1.png` to `image6.png`
- [ ] Images load in browser
- [ ] Slider navigation works
- [ ] Images look good on mobile
- [ ] Text is readable over images
- [ ] No console errors

## 🚀 Performance Tips

1. **Lazy Loading** (Optional):
   - Load images only when needed
   - Improves initial page load

2. **WebP Format**:
   - Better compression than PNG/JPG
   - Smaller file sizes

3. **Responsive Images**:
   - Serve different sizes for different devices
   - Use `srcset` attribute

4. **CDN Hosting**:
   - Host images on CDN for faster loading
   - Examples: Cloudinary, ImageKit

## 📊 Expected Results

With images properly added:
- ✅ Hero slider shows 6 beautiful slides
- ✅ Smooth transitions between images
- ✅ Text overlays are readable
- ✅ Navigation works perfectly
- ✅ Responsive on all devices
- ✅ Fast loading times

## 🆘 Need Help?

If images still don't show:
1. Check browser console (F12) for errors
2. Verify folder and file names
3. Try absolute paths: `/hero section images/image1.png`
4. Check file permissions
5. Clear browser cache (Ctrl+F5)

---

**Your hero section is now ready for beautiful images! 🎉**
