# Public Assets

This folder contains static assets served by Next.js.

## Structure

### `/models/`
Place your 3D bird model files (.glb format) here.

**Expected files:**
- `bird-sparrow.glb` - House Sparrow 3D model
- `bird-parrot.glb` - Rose-ringed Parakeet 3D model
- Additional bird models as needed

**Note:** GLB files are not included in the repository. You'll need to:
1. Create or obtain 3D models of birds
2. Export them in GLB format
3. Place them in this directory
4. Update the `modelPath` in `data/birds.json` to match your filenames

### Obtaining 3D Models

You can get bird models from:
- **Sketchfab** (https://sketchfab.com) - Search for free bird models with Creative Commons licenses
- **TurboSquid** - Free and paid models
- **CGTrader** - Free and paid models
- **Create your own** using Blender or other 3D software

### Model Requirements

- Format: GLB (GL Transmission Format Binary)
- Recommended polygon count: 5,000 - 50,000 triangles
- Include textures embedded in GLB
- Optimize for web (compress textures, reduce geometry if needed)

### Other Assets

- `favicon.ico` - Site favicon (16x16 or 32x32 pixels)
- Add images, PDFs, or other static files as needed
