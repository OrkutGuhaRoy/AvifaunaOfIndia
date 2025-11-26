# 3D Bird Models

This directory contains GLB format 3D models for the Bird Atlas.

## Current Models

List your actual GLB files here. For example:
- `bird-sparrow.glb` - House Sparrow model
- `bird-parrot.glb` - Rose-ringed Parakeet model

## Model Requirements

- **Format:** GLB (binary glTF)
- **Recommended Size:** Under 5MB per model
- **Polygon Count:** 5,000 - 50,000 triangles
- **Textures:** Embedded in GLB file
- **Scale:** Models should be reasonably sized (will be scaled in viewer)

## Testing Your Models

1. Place your `.glb` file in this directory
2. Update `data/birds.json` with the correct `modelPath`
3. Run `npm run dev` and navigate to the bird's detail page
4. The 3D viewer should load and display your model

## Troubleshooting

If models don't load:
- Check browser console for errors
- Verify file path matches exactly (case-sensitive)
- Ensure GLB file is valid (test in https://gltf-viewer.donmccurdy.com/)
- Check file size (very large files may take time to load)
- Clear browser cache and reload

## Model Sources

Free bird models can be found at:
- Sketchfab (https://sketchfab.com/search?q=bird&type=models)
- Poly Haven (https://polyhaven.com/)
- Free3D (https://free3d.com/)
