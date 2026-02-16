export const ITEMS_DOCS = `
# Hytale Custom Items & Interactions

## Setup Requirements
1. Set IncludesAssetPack to true in manifest.json
2. Create folder structure:
   - Server/Item/Items/my_new_item.json (item definition)
   - Common/Icons/ItemsGenerated/my_new_item_icon.png (inventory icon)
   - Common/Items/my_new_item/model.blockymodel (3D model)
   - Common/Items/my_new_item/model_texture.png (model texture)

## Item Definition JSON

\`\`\`json
{
  "TranslationProperties": {
    "Name": "My New Item",
    "Description": "My New Item Description"
  },
  "Id": "My_New_Item",
  "Icon": "Icons/ItemsGenerated/my_new_item_icon.png",
  "Model": "Items/my_new_item/model.blockymodel",
  "Texture": "Items/my_new_item/model_texture.png",
  "Quality": "Common",
  "MaxStack": 1,
  "Categories": ["Items.Example"]
}
\`\`\`

## Crafting Recipe Configuration

\`\`\`json
"Recipe": {
  "TimeSeconds": 3.5,
  "Input": [
    {"ItemId": "Ingredient_1", "Quantity": 15},
    {"ItemId": "Ingredient_2", "Quantity": 15}
  ],
  "BenchRequirement": [{
    "Id": "Workbench",
    "Type": "Crafting",
    "Categories": ["Workbench_Survival"]
  }]
}
\`\`\`

## Custom Interactions

### Creating a Custom Interaction
Inherit from SimpleInstantInteraction:

\`\`\`java
public class MyCustomInteraction extends SimpleInstantInteraction {
    public static final BuilderCodec<MyCustomInteraction> CODEC =
        BuilderCodec.builder(
            MyCustomInteraction.class,
            MyCustomInteraction::new,
            SimpleInstantInteraction.CODEC
        ).build();

    @Override
    protected void firstRun(@Nonnull InteractionType interactionType,
        @Nonnull InteractionContext interactionContext,
        @Nonnull CooldownHandler cooldownHandler) {
        // Custom behavior when item is used
    }
}
\`\`\`

### Registering an Interaction
\`\`\`java
public class MyPlugin extends JavaPlugin {
    @Override
    protected void setup() {
        this.getCodecRegistry(Interaction.CODEC)
            .register("my_custom_interaction_id",
                MyCustomInteraction.class,
                MyCustomInteraction.CODEC);
    }
}
\`\`\`

### Linking Interaction to Item JSON
\`\`\`json
"Interactions": {
  "Secondary": {
    "Interactions": [
      {"Type": "my_custom_interaction_id"}
    ]
  }
}
\`\`\`

### Interaction with Player Access
\`\`\`java
public class SendMessageInteraction extends SimpleInstantInteraction {
    public static final BuilderCodec<SendMessageInteraction> CODEC =
        BuilderCodec.builder(
            SendMessageInteraction.class,
            SendMessageInteraction::new,
            SimpleInstantInteraction.CODEC
        ).build();

    @Override
    protected void firstRun(@Nonnull InteractionType interactionType,
        @Nonnull InteractionContext interactionContext,
        @Nonnull CooldownHandler cooldownHandler) {
        CommandBuffer<EntityStore> commandBuffer =
            interactionContext.getCommandBuffer();

        Player player = commandBuffer.getComponent(
            interactionContext.getEntity(),
            Player.getComponentType());

        ItemStack itemStack = interactionContext.getHeldItem();
        player.sendMessage(Message.raw(
            "You have used the custom item " +
            itemStack.getItemId()));
    }
}
\`\`\`

## Interaction Types

- **SimpleInstantInteraction** — Single immediate action
- **Condition** — Check conditions before allowing interaction
- **Charging** — Require player to hold for a duration
- **Serial** — Execute interactions in sequence
- **Replace** — Override default item behavior

### Advanced Interaction JSON (Condition + Charging)
\`\`\`json
"Interactions": {
  "Secondary": {
    "Interactions": [{
      "Type": "Condition",
      "Crouching": true,
      "Failed": "Block_Secondary",
      "Next": {
        "Type": "Charging",
        "FailsOnDamage": true,
        "HorizontalSpeedMultiplier": 0.5,
        "Next": {
          "2.5": {"Type": "my_custom_interaction_id"}
        }
      }
    }]
  }
}
\`\`\`

## Key Classes
- SimpleInstantInteraction — base for custom interactions
- InteractionContext — provides getCommandBuffer(), getEntity(), getHeldItem()
- InteractionType — the type of interaction trigger
- CooldownHandler — manages interaction cooldowns
- BuilderCodec — required for each interaction class (extends SimpleInstantInteraction.CODEC)
- ItemStack — getItemId(), quantity, etc.
`;
