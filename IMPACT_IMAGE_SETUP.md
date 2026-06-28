# 🖼️ Hunar Impact Section - Image Setup Guide

## 📁 Folder Structure Required

```
your-project/
├── index.html
├── styles.css
├── script.js
├── hero section images/
│   └── (6 hero images)
└── HUNAR IMPACT/              ← Create this folder
    └── image1.png             ← Add your impact image
```

## 🎯 Image Requirements

### Technical Specifications
- **File Name**: `image1.png` (exactly)
- **Folder Name**: `HUNAR IMPACT` (exactly, all caps with space)
- **Format**: PNG or JPG
- **Recommended Size**: 1600x500px
- **Aspect Ratio**: 16:5 (wide banner)
- **File Size**: < 300KB (optimized)
- **Quality**: High resolution

### Image Content Guidelines

The image should show:
- ✅ Artisan at work (preferred)
- ✅ Craftsmanship in action
- ✅ Traditional techniques
- ✅ People/workers (authentic)
- ✅ Warm, earthy tones
- ✅ Professional photography

**Example Subjects:**
- Artisan working with fabrics
- Block printing process
- Hand embroidery work
- Weaving or textile work
- Workshop/studio environment

## 📝 Setup Steps

### Step 1: Create Folder
1. In your project root directory
2. Create a folder named: `HUNAR IMPACT`
3. **Important**: Use exact name with space and all caps

### Step 2: Add Image
1. Copy your impact image
2. Rename it to: `image1.png`
3. Place it in the `HUNAR IMPACT` folder

### Step 3: Test
1. Open `index.html` in browser
2. Scroll to "HUNAR IMPACT" section
3. Image should display with stats overlay

## 🎨 Image Design Tips

### Composition
- **Left Side**: Can be darker/busier (will be covered less)
- **Right Side**: Keep important elements visible (stats overlay here)
- **Center**: Main subject/focal point
- **Lighting**: Natural, warm lighting preferred

### Color Palette
- Warm tones (browns, golds, earth colors)
- Authentic, natural colors
- Avoid overly saturated colors
- Match brand aesthetic

### Subject Matter
**Good Examples:**
- ✅ Artisan working with blue fabrics
- ✅ Hands doing block printing
- ✅ Traditional craft workshop
- ✅ Textile production process

**Avoid:**
- ❌ Stock photos that look fake
- ❌ Overly posed shots
- ❌ Too dark or too bright
- ❌ Cluttered backgrounds

## 🎯 Current Implementation

### HTML Structure
```html
<div class="impact-banner">
    <div class="impact-image">
        <img src="HUNAR IMPACT/image1.png" alt="Hunar Impact" class="impact-img">
    </div>
    <div class="impact-content-overlay">
        <!-- Stats and text -->
    </div>
</div>
```

### CSS Styling
```css
.impact-img {
    width: 100%;
    height: 100%;
    object-fit: cover;        /* Covers entire area */
    object-position: center;  /* Centered */
}
```

## 📱 Responsive Behavior

### Desktop (1024px+)
- **Height**: 500px
- **Layout**: Image with right-side overlay (50% width)
- **Stats**: Horizontal row on right side

### Tablet (768px - 1024px)
- **Height**: 450px
- **Layout**: Image with overlay (55% width)
- **Stats**: Horizontal row, slightly smaller

### Mobile (< 768px)
- **Height**: 400px
- **Layout**: Full-width overlay over image
- **Stats**: Horizontal row, compact
- **Overlay**: Darker (60% opacity) for readability

### Small Mobile (< 480px)
- **Height**: 500px
- **Layout**: Full-width overlay
- **Stats**: Vertical stack
- **Overlay**: Dark (65% opacity)

## 🔧 Troubleshooting

### Image Not Showing?

**Check 1: Folder Name**
```
✅ Correct: HUNAR IMPACT
❌ Wrong: hunar impact
❌ Wrong: Hunar Impact
❌ Wrong: HUNAR-IMPACT
```

**Check 2: File Name**
```
✅ Correct: image1.png
❌ Wrong: Image1.png
❌ Wrong: image-1.png
❌ Wrong: impact.png
```

**Check 3: File Path**
- Folder should be in same directory as `index.html`
- Path: `./HUNAR IMPACT/image1.png`

**Check 4: Browser Console**
- Press F12 to open DevTools
- Check Console tab for errors
- Look for 404 errors (file not found)

### Different Image Format?

If your image is JPG instead of PNG:

**Option 1: Rename to PNG**
```bash
# Just rename the file extension
image1.jpg → image1.png
```

**Option 2: Update HTML**
```html
<!-- Change .png to .jpg -->
<img src="HUNAR IMPACT/image1.jpg" alt="Hunar Impact" class="impact-img">
```

### Image Looks Stretched?

Adjust the `object-fit` property in CSS:

```css
.impact-img {
    object-fit: cover;    /* Default - fills area, may crop */
    /* OR */
    object-fit: contain;  /* Shows full image, may have gaps */
}
```

### Image Position Wrong?

Adjust the `object-position` property:

```css
.impact-img {
    object-position: center;  /* Default */
    /* OR */
    object-position: left;    /* Align left */
    object-position: right;   /* Align right */
    object-position: top;     /* Align top */
}
```

## 🎨 Image Optimization

### Before Adding:

1. **Resize Image**
   - Use: Photoshop, GIMP, or online tools
   - Target: 1600x500px
   - Maintain aspect ratio

2. **Compress Image**
   - Use: TinyPNG, Squoosh, or ImageOptim
   - Target: < 300KB
   - Quality: 80-85%

3. **Format Choice**
   - **PNG**: If transparency needed
   - **JPG**: For photos (recommended)
   - **WebP**: Best compression (modern browsers)

### Online Tools:
- **TinyPNG**: https://tinypng.com/
- **Squoosh**: https://squoosh.app/
- **Compressor**: https://compressor.io/
- **Resize**: https://www.iloveimg.com/resize-image

## 🎯 Overlay Customization

### Adjust Overlay Darkness

In `styles.css`, find `.impact-content-overlay`:

```css
/* Desktop - Light overlay */
.impact-content-overlay {
    background: linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.1) 100%);
}

/* Mobile - Darker overlay */
@media (max-width: 768px) {
    .impact-content-overlay {
        background: rgba(0, 0, 0, 0.6); /* Change 0.6 to 0.4-0.8 */
    }
}
```

### Adjust Overlay Position

```css
.impact-content-overlay {
    right: 0;      /* Right side (default) */
    width: 50%;    /* Half width */
}

/* For left side overlay */
.impact-content-overlay {
    left: 0;       /* Left side */
    right: auto;
}

/* For full width overlay */
.impact-content-overlay {
    width: 100%;   /* Full width */
}
```

## 📊 Expected Results

With image properly added:
- ✅ Professional impact banner
- ✅ Image shows artisan/craft work
- ✅ Stats overlay on right side (desktop)
- ✅ Text is readable over image
- ✅ Responsive on all devices
- ✅ Fast loading

## ✅ Quality Checklist

Before going live:
- [ ] Image is authentic and professional
- [ ] Image is optimized (< 300KB)
- [ ] Image is properly sized (1600x500px)
- [ ] Folder name is correct: `HUNAR IMPACT`
- [ ] File name is correct: `image1.png`
- [ ] Image loads in browser
- [ ] Stats are readable over image
- [ ] Looks good on mobile
- [ ] No console errors

## 🎨 Alternative Approaches

### Option 1: Background Image (Current)
```html
<img src="HUNAR IMPACT/image1.png" alt="Hunar Impact">
```
**Pros**: Better SEO, accessibility
**Cons**: Slightly more complex CSS

### Option 2: CSS Background
```html
<div class="impact-image" style="background-image: url('HUNAR IMPACT/image1.png');"></div>
```
**Pros**: Simpler HTML
**Cons**: Less accessible

### Option 3: Picture Element (Advanced)
```html
<picture>
    <source media="(max-width: 768px)" srcset="HUNAR IMPACT/image1-mobile.png">
    <img src="HUNAR IMPACT/image1.png" alt="Hunar Impact">
</picture>
```
**Pros**: Different images for different screens
**Cons**: Need multiple image files

## 🚀 Performance Tips

1. **Use WebP Format**
   - Better compression than PNG/JPG
   - Smaller file sizes
   - Modern browser support

2. **Lazy Loading** (Optional)
   ```html
   <img src="HUNAR IMPACT/image1.png" loading="lazy" alt="Hunar Impact">
   ```

3. **Responsive Images** (Advanced)
   ```html
   <img 
       src="HUNAR IMPACT/image1.png"
       srcset="HUNAR IMPACT/image1-small.png 800w,
               HUNAR IMPACT/image1.png 1600w"
       sizes="(max-width: 768px) 800px, 1600px"
       alt="Hunar Impact">
   ```

## 📸 Image Sources

### Free Stock Photos:
- **Unsplash**: https://unsplash.com/
- **Pexels**: https://www.pexels.com/
- **Pixabay**: https://pixabay.com/

### Search Terms:
- "artisan working"
- "textile crafts"
- "hand weaving"
- "block printing"
- "traditional crafts"
- "handmade textiles"

## 🎯 Final Result

With the image properly added:
- ✅ Professional impact section
- ✅ Authentic artisan imagery
- ✅ Clear statistics overlay
- ✅ Responsive design
- ✅ Fast loading
- ✅ SEO-friendly
- ✅ Accessible

---

**Your Hunar Impact section is now ready with a beautiful image! 🎨**
