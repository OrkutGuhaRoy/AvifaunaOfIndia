# 3D Bird Models

This directory contains GLB format 3D models for the Bird Atlas.

## Current Models

The following GLB files are currently available:

1. `Accipiter gentilis.glb` - Northern Goshawk
2. `Anous stolidus.glb` - Brown Noddy
3. `Asian_Koel_(Eudynamys_scolopaceus)_Male_.glb` - Asian Koel (Male)
4. `Chalcophaps indica.glb` - Emerald Dove
5. `Columbina_talpacoti.glb` - Ruddy Ground Dove
6. `Common_Hill_Myna_(Gracula_religiosa).glb` - Common Hill Myna
7. `Ducula aenea.glb` - Green Imperial Pigeon
8. `Flame-throated_Bulbul.glb` - Flame-throated Bulbul
9. `Francolinus_francolinus.glb` - Black Francolin
10. `Great_hornbill.glb` - Great Hornbill
11. `Great_Indian_Bustard.glb` - Great Indian Bustard

**Total Models:** 11 species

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
