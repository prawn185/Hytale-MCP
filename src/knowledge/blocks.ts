export const BLOCKS_DOCS = `
# Hytale Custom Blocks

## Setup Requirements
1. Set IncludesAssetPack to true in manifest.json
2. Create directory structure:
   - Server/Item/Items/my_new_block.json (block definition)
   - Server/Languages/en-US/items.lang (translations)
   - Common/Icons/ItemsGenerated/my_new_block.png (icon)
   - Common/Blocks/my_new_block/model.blockymodel (3D model)
   - BlockTextures/my_new_block.png (texture)

## Translation File
Server/Languages/en-US/items.lang:
\`\`\`
my_new_block.name = My New Block
my_new_block.description = My Description
\`\`\`

## Block Definition JSON
\`\`\`json
{
  "TranslationProperties": {
    "Name": "items.my_new_block.name",
    "Description": "items.my_new_block.description"
  },
  "Id": "My_New_Block",
  "MaxStack": 100,
  "Icon": "Icons/ItemsGenerated/my_new_block.png",
  "Categories": ["Blocks.Rocks"],
  "PlayerAnimationsId": "Block",
  "Set": "Rock_Stone",
  "BlockType": {
    "Material": "Solid",
    "DrawType": "Cube",
    "Group": "Stone",
    "Flags": {},
    "Gathering": {
      "Breaking": {
        "GatherType": "Rocks",
        "ItemId": "my_new_block"
      }
    },
    "BlockParticleSetId": "Stone",
    "Textures": [
      {
        "All": "BlockTextures/my_new_block.png"
      }
    ],
    "ParticleColor": "#aeae8c",
    "BlockSoundSetId": "Stone",
    "BlockBreakingDecalId": "Breaking_Decals_Rock"
  },
  "ResourceTypes": [
    {
      "Id": "Rock"
    }
  ]
}
\`\`\`

## Key Block Properties

| Property | Purpose |
|----------|---------|
| Id | Unique identifier for your block |
| Material | Solid vs transparent behavior |
| DrawType | Visual rendering (e.g., Cube) |
| Group | Logical categorization |
| Textures | Image file references for appearance |
| Gathering | Mining/breaking mechanics |
| BlockParticleSetId | Particle effects during destruction |
| BlockSoundSetId | Audio effects |
| ResourceTypes | What the block drops |
| ParticleColor | Color hex for particles |
| BlockBreakingDecalId | Visual decal when breaking |

## Texture Configuration

### All Faces Same
\`\`\`json
"Textures": [{"All": "BlockTextures/my_block.png"}]
\`\`\`

### Per-Face Textures (inferred pattern)
\`\`\`json
"Textures": [{
  "Top": "BlockTextures/my_block_top.png",
  "Bottom": "BlockTextures/my_block_bottom.png",
  "Side": "BlockTextures/my_block_side.png"
}]
\`\`\`

## Gathering Configuration
\`\`\`json
"Gathering": {
  "Breaking": {
    "GatherType": "Rocks",
    "ItemId": "my_new_block"
  }
}
\`\`\`
GatherType determines what tool type is effective (Rocks, Wood, etc.)

## Important Notes
- All referenced files (textures, models, icons) must exist at their specified paths
- File paths must match exactly as specified in the JSON
- Translation keys use dot notation: items.my_new_block.name
- Icon paths typically use Icons/ItemsGenerated/ folder
- Block models use .blockymodel format
- The Id field is used to reference the block throughout the system
`;
