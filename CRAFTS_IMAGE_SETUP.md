# 🖼️ Hunar Crafts Section - Image Setup Guide

## 📁 Folder Structure Required

```
your-project/
├── index.html
├── styles.css
├── script.js
├── hero section images/
│   └── (6 hero images)
├── HUNAR IMPACT/
│   └── image1.png
├── Categories images/
│   └── (4 category images)
└── HUNAR CRAFTS/              ← Create this folder
    ├── image1.png             ← Block Making
    ├── image2.png             ← Block Printing
    └── image3.png             ← Hand Embroidery
```

## 🎯 Image Requirements

### Technical Specifications
- **File Names**: `image1.png`, `image2.png`, `image3.png`
- **Folder Name**: `HUNAR CRAFTS` (exactly, all caps with space)
- **Format**: PNG or JPG
- **Recommended Size**: 600x600px (square)
- **Aspect Ratio**: 1:1 (square)
- **File Size**: < 300KB each (optimized)
- **Quality**: High resolution

### Image Mapping
1. **image1.png** → BLOCK MAKING
2. **image2.png** → BLOCK PRINTING
3. **image3.png** → HAND EMBROIDERY

## 📝 Setup Steps

### Step 1: Create Folder
1. In your project root directory
2. Create a folder named: `HUNAR CRAFTS`
3. **Important**: Use exact name with space and all caps

### Step 2: Add Images
1. Copy your 3 craft images
2. Rename them to:
   - `image1.png` (Block Making)
   - `image2.png` (Block Printing)
   - `image3.png` (Hand Embroidery)
3. Place all in the `HUNAR CRAFTS` folder

### Step 3: Test
1. Open `index.html` in browser
2. Scroll to "HUNAR CRAFTS" section
3. All 3 images should display in a row

## 🎨 Image Content Guidelines

### Image 1 - BLOCK MAKING
**Content:**
- Artisan carving wooden block
- Close-up of block making process
- Hands working on block
- Traditional tools visible

**Style:**
- Warm, earthy tones
- Natural lighting
- Authentic craftsmanship
- Detail-focused

**Composition:**
- Close-up or medium shot
- Hands and tools visible
- Clear focus on craft
- Professional photography

---

### Image 2 - BLOCK PRINTING
**Content:**
- Block printing in action
- Fabric with printed patterns
- Artisan applying block to fabric
- Colorful dyes and patterns

**Style:**
- Vibrant colors
- Action shot
- Traditional technique
- Authentic setting

**Composition:**
- Process clearly visible
- Patterns in focus
- Hands working
- Dynamic angle

---

### Image 3 - HAND EMBROIDERY
**Content:**
- Hand embroidery work
- Needle and thread visible
- Intricate patterns
- Artisan's hands working

**Style:**
- Delicate, detailed
- Soft lighting
- Close-up shots
- Traditional craft

**Composition:**
- Extreme close-up
- Hands and work visible
- Pattern details clear
- Professional quality

## 🎯 Layout Structure

### Desktop (3 Columns)
```
┌──────────────┬──────────────┬──────────────┐
│ BLOCK MAKING │BLOCK PRINTING│HAND EMBROIDERY│
│   [Image]    │   [Image]    │   [Image]    │
│   400px      │   400px      │   400px      │
└──────────────┴──────────────┴──────────────┘
```

### Mobile (1 Column)
```
┌──────────────┐
│ BLOCK MAKING │
│   [Image]    │
│   350px      │
├──────────────┤
│BLOCK PRINTING│
│   [Image]    │
│   350px      │
├──────────────┤
│HAND EMBROIDERY│
│   [Image]    │
│   350px      │
└──────────────┘
```

## 🎨 Image Design Tips

### Photography Style
- **Close-up**: Detail shots preferred
- **Authentic**: Real artisans at work
- **Natural**: Good lighting, no flash
- **Professional**: High-quality photography

### Color Palette
- **Block Making**: Browns, wood tones
- **Block Printing**: Vibrant, colorful
- **Hand Embroidery**: Soft, delicate colors

### Composition
- **Focus**: Sharp, clear subject
- **Background**: Slightly blurred or clean
- **Hands**: Visible in action
- **Tools**: Traditional craft tools shown

## 🔧 Current Implementation

### HTML Structure
```html
<div class="fg-craft-card">
    <div class="fg-craft-image">
        <img src="HUNAR CRAFTS/image1.png" alt="Block Making" class="fg-craft-img">
    </div>
    <h3 class="fg-craft-title">BLOCK MAKING</h3>
</div>
```

### CSS Styling
```css
.fg-craft-img {
    width: 100%;
    height: 100%;
    object-fit: cover;        /* Fills area, may crop */
    object-position: center;  /* Centered */
}

.fg-craft-card:hover .fg-craft-img {
    transform: scale(1.05);   /* Zoom on hover */
}
```

## 📱 Responsive Behavior

### Desktop (1024px+)
- **Grid**: 3 columns
- **Image Height**: 400px
- **Gap**: 1.5rem between cards
- **Border Radius**: 8px

### Tablet (768px - 1024px)
- **Grid**: 3 columns
- **Image Height**: 350px
- **Gap**: 1rem

### Mobile (< 768px)
- **Grid**: 1 column
- **Image Height**: 350px
- **Gap**: 1.5rem
- **Stacked**: Vertical layout

### Small Mobile (< 480px)
- **Grid**: 1 column
- **Image Height**: 300px
- **Gap**: 1.5rem

## 🔧 Troubleshooting

### Images Not Showing?

**Check 1: Folder Name**
```
✅ Correct: HUNAR CRAFTS
❌ Wrong: hunar crafts
❌ Wrong: Hunar Crafts
❌ Wrong: HUNAR-CRAFTS
```

**Check 2: File Names**
```
✅ Correct: image1.png, image2.png, image3.png
❌ Wrong: Image1.png, craft1.png, block-making.png
```

**Check 3: File Path**
- Folder should be in same directory as `index.html`
- Path: `./HUNAR CRAFTS/image1.png`

**Check 4: Browser Console**
- Press F12 to open DevTools
- Check Console for errors
- Look for 404 errors

### Different Image Format?

If your images are JPG:

**Option 1: Rename Extensions**
```bash
image1.jpg → image1.png
image2.jpg → image2.png
image3.jpg → image3.png
```

**Option 2: Update HTML**
```html
<!-- Change all .png to .jpg -->
<img src="HUNAR CRAFTS/image1.jpg" alt="Block Making">
<img src="HUNAR CRAFTS/image2.jpg" alt="Block Printing">
<img src="HUNAR CRAFTS/image3.jpg" alt="Hand Embroidery">
```

### Image Looks Cropped?

The default `object-fit: cover` fills the area and may crop:

**To show full image without cropping:**
```css
.fg-craft-img {
    object-fit: contain;  /* Shows full image */
}
```

**To adjust crop position:**
```css
.fg-craft-img {
    object-position: top;     /* Crop from bottom */
    object-position: bottom;  /* Crop from top */
    object-position: left;    /* Crop from right */
}
```

## 🎨 Image Optimization

### Before Adding:

1. **Resize Images**
   - Target: 600x600px (square)
   - Maintain aspect ratio
   - Use: Photoshop, GIMP, or online tools

2. **Compress Images**
   - Target: < 300KB per image
   - Quality: 80-85%
   - Use: TinyPNG, Squoosh

3. **Format Choice**
   - **JPG**: For photos (recommended)
   - **PNG**: If transparency needed
   - **WebP**: Best compression

### Online Tools:
- **Resize**: https://www.iloveimg.com/resize-image
- **Compress**: https://tinypng.com/
- **Optimize**: https://squoosh.app/

## 🎯 Card Customization

### Change Image Height
```css
.fg-craft-image {
    height: 400px; /* Adjust as needed */
}
```

### Change Border Radius
```css
.fg-craft-image {
    border-radius: 8px; /* 0, 4px, 12px, 16px */
}
```

### Change Hover Zoom
```css
.fg-craft-card:hover .fg-craft-img {
    transform: scale(1.05); /* 1.03, 1.1, etc. */
}
```

### Change Shadow
```css
.fg-craft-image {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); /* Adjust */
}
```

## 📊 Expected Results

With images properly added:
- ✅ 3 craft cards in a row (desktop)
- ✅ Professional craft photography
- ✅ Clear titles below images
- ✅ Hover zoom effect
- ✅ Responsive on all devices
- ✅ Fast loading
- ✅ SEO-friendly

## ✅ Quality Checklist

Before going live:
- [ ] All 3 images added
- [ ] Images are professional quality
- [ ] Images are optimized (< 300KB each)
- [ ] Images are properly sized (600x600px)
- [ ] Folder name correct: `HUNAR CRAFTS`
- [ ] File names correct: `image1.png` to `image3.png`
- [ ] Images load in browser
- [ ] Titles are readable
- [ ] Hover effects work
- [ ] Mobile view looks good
- [ ] No console errors

## 🎨 Image Sources

### Free Stock Photos:
- **Unsplash**: https://unsplash.com/
- **Pexels**: https://www.pexels.com/
- **Pixabay**: https://pixabay.com/

### Search Terms:
- "block printing craft"
- "hand embroidery work"
- "artisan carving block"
- "traditional textile craft"
- "handmade block printing"
- "embroidery close up"

## 🚀 Performance Tips

1. **Lazy Loading**
   ```html
   <img src="HUNAR CRAFTS/image1.png" loading="lazy" alt="Block Making">
   ```

2. **WebP Format**
   ```html
   <picture>
       <source srcset="HUNAR CRAFTS/image1.webp" type="image/webp">
       <img src="HUNAR CRAFTS/image1.png" alt="Block Making">
   </picture>
   ```

## 🎯 Final Result

With images properly added:
- ✅ Professional craft showcase
- ✅ Authentic artisan imagery
- ✅ Clean card design
- ✅ Smooth hover effects
- ✅ Fully responsive
- ✅ Fast loading
- ✅ SEO-optimized
- ✅ Accessible

---

**Your Hunar Crafts section is now ready with beautiful craft images! 🎨**
