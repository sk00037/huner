# 🖼️ Our Crafts Section - Complete Setup Guide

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
├── HUNAR CRAFTS/
│   └── (3 craft images)
└── Our Crafts/                ← Create this folder
    ├── image1.png             ← Block Printing
    ├── image2.png             ← Screen Printing
    ├── image3.png             ← Hand Embroidery
    └── image4.png             ← Digital Printing
```

## 🎯 Image Requirements

### Technical Specifications
- **File Names**: `image1.png`, `image2.png`, `image3.png`, `image4.png`
- **Folder Name**: `Our Crafts` (exactly, with space, O and C capital)
- **Format**: PNG or JPG
- **Recommended Size**: 600x600px (square)
- **Aspect Ratio**: 1:1 (square)
- **File Size**: < 300KB each (optimized)
- **Quality**: High resolution

### Image Mapping
1. **image1.png** → Block Printing
2. **image2.png** → Screen Printing
3. **image3.png** → Hand Embroidery
4. **image4.png** → Digital Printing

## 📝 Setup Steps

### Step 1: Create Folder
1. In your project root directory
2. Create a folder named: `Our Crafts`
3. **Important**: Use exact name with space (O and C capital)

### Step 2: Add Images
1. Copy your 4 craft images
2. Rename them to:
   - `image1.png` (Block Printing)
   - `image2.png` (Screen Printing)
   - `image3.png` (Hand Embroidery)
   - `image4.png` (Digital Printing)
3. Place all in the `Our Crafts` folder

### Step 3: Test
1. Open `index.html` in browser
2. Scroll to "OUR CRAFTS" section
3. All 4 cards should display

## 🎨 New Amazon/Flipkart Style Design

### Card Structure
```
┌─────────────────────┐
│                     │
│   [Product Image]   │ ← Clean image area
│                     │
├─────────────────────┤
│   Craft Title       │ ← Title
│   Description text  │ ← Description
└─────────────────────┘
```

### Visual Features
- ✅ White background cards
- ✅ 1px border (#e5e5e5)
- ✅ 8px rounded corners
- ✅ Shadow on hover
- ✅ Image fills card (no padding)
- ✅ Separate text section
- ✅ Title + Description

## 🎯 Image Content Guidelines

### Image 1 - Block Printing
**Content:**
- Block printing process
- Wooden blocks with patterns
- Artisan applying block to fabric
- Colorful printed patterns

**Style:**
- Vibrant colors
- Action shot
- Traditional technique
- Clear process visible

---

### Image 2 - Screen Printing
**Content:**
- Screen printing setup
- Mesh screen with design
- Printing process
- Modern technique

**Style:**
- Professional setup
- Clean, modern
- Technical detail
- Process-focused

---

### Image 3 - Hand Embroidery
**Content:**
- Hand embroidery work
- Needle and thread
- Intricate patterns
- Artisan hands working

**Style:**
- Close-up detail
- Delicate work
- Traditional craft
- Soft, elegant

---

### Image 4 - Digital Printing
**Content:**
- Digital printing machine
- Modern technology
- Printed fabric
- Contemporary process

**Style:**
- Modern, tech-focused
- Clean setup
- Professional equipment
- High-tech feel

## 📱 Layout Structure

### Desktop (4 Columns)
```
┌──────┬──────┬──────┬──────┐
│Card 1│Card 2│Card 3│Card 4│
│320px │320px │320px │320px │
└──────┴──────┴──────┴──────┘
```

### Tablet (3 Columns)
```
┌──────┬──────┬──────┐
│Card 1│Card 2│Card 3│
├──────┼──────┼──────┤
│Card 4│      │      │
└──────┴──────┴──────┘
```

### Mobile (2 Columns)
```
┌──────┬──────┐
│Card 1│Card 2│
├──────┼──────┤
│Card 3│Card 4│
└──────┴──────┘
```

### Small Mobile (1 Column)
```
┌──────┐
│Card 1│
├──────┤
│Card 2│
├──────┤
│Card 3│
├──────┤
│Card 4│
└──────┘
```

## 🎨 Design Specifications

### Card Styling
```css
.craft-card {
    background: #ffffff;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    overflow: hidden;
}
```

### Image Section
```css
.craft-image {
    height: 320px;
    background: #fafafa;
}
```

### Text Section
```css
.craft-info {
    padding: 1.25rem;
    border-top: 1px solid #e5e5e5;
}
```

### Hover Effect
```css
.craft-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
}
```

## 🔧 Troubleshooting

### Images Not Showing?

**Check 1: Folder Name**
```
✅ Correct: Our Crafts
❌ Wrong: our crafts
❌ Wrong: Our-Crafts
❌ Wrong: OurCrafts
```

**Check 2: File Names**
```
✅ Correct: image1.png, image2.png, image3.png, image4.png
❌ Wrong: Image1.png, craft1.png, block-printing.png
```

**Check 3: File Path**
- Folder should be in same directory as `index.html`
- Path: `./Our Crafts/image1.png`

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
image4.jpg → image4.png
```

**Option 2: Update HTML**
```html
<!-- Change all .png to .jpg -->
<img src="Our Crafts/image1.jpg" alt="Block Printing">
<img src="Our Crafts/image2.jpg" alt="Screen Printing">
<img src="Our Crafts/image3.jpg" alt="Hand Embroidery">
<img src="Our Crafts/image4.jpg" alt="Digital Printing">
```

## 🎯 Optimization Tips

### Before Adding:

1. **Resize Images**
   - Target: 600x600px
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

## ✅ Quality Checklist

Before going live:
- [ ] All 4 images added
- [ ] Images are professional quality
- [ ] Images are optimized (< 300KB each)
- [ ] Images are properly sized (600x600px)
- [ ] Folder name correct: `Our Crafts`
- [ ] File names correct: `image1.png` to `image4.png`
- [ ] Images load in browser
- [ ] Cards look professional
- [ ] Hover effects work
- [ ] Mobile view looks good
- [ ] No console errors

## 🎨 Customization Options

### Change Image Height
```css
.craft-image {
    height: 320px; /* Adjust as needed */
}
```

### Change Card Border
```css
.craft-card {
    border: 1px solid #e5e5e5; /* Change color/width */
}
```

### Change Hover Shadow
```css
.craft-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); /* Adjust */
}
```

### Change Text Padding
```css
.craft-info {
    padding: 1.25rem; /* Adjust spacing */
}
```

## 📊 Expected Results

With images properly added:
- ✅ 4 professional craft cards
- ✅ Amazon/Flipkart style design
- ✅ Clean white cards with borders
- ✅ Separate image and text sections
- ✅ Hover effects working
- ✅ Fully responsive
- ✅ Fast loading
- ✅ SEO-friendly

## 🎯 Final Summary

### All Image Sections Complete! 🎉

Your website now has images in:
1. ✅ **Hero Section** - 6 slides
2. ✅ **Impact Section** - 1 image
3. ✅ **Categories** - 4 images
4. ✅ **Hunar Crafts** - 3 images
5. ✅ **Our Crafts** - 4 images

**Total: 18 images across 5 sections!**

### Consistent Design
All card sections now have:
- ✅ Same Amazon/Flipkart style
- ✅ White cards with borders
- ✅ Hover effects
- ✅ Professional look
- ✅ Fully responsive

---

**Your complete e-commerce website is now ready! 🚀**
