export const UI_DOCS = `
# Hytale Custom UI System

## Markup Syntax

Elements follow the pattern: ElementType { Property: value; }

### Named Elements
Use hash syntax for code access:
\`\`\`
Label #MyLabel { Text: "content"; }
\`\`\`

### Property Assignment
\`\`\`
Style: LabelStyle(FontSize: 16);
// Or with type inference:
Style: (FontSize: 16);
\`\`\`

### Child Elements
Groups support multiple children:
\`\`\`
Group {
    LayoutMode: Left;
    Label { Text: "First"; FlexWeight: 1; }
    Label { Text: "Second"; FlexWeight: 2; }
}
\`\`\`

## Document Organization

### Named Expressions (reusable values)
Prefixed with @ at block tops:
\`\`\`
@Title = "Hytale";
Label { Text: @Title; }
\`\`\`

### Spread Operators
Override specific fields while preserving others:
\`\`\`
Style: (...@MyBaseStyle, FontSize: 36);
\`\`\`

### Cross-File References
Dollar-sign syntax:
\`\`\`
$Common = "../Common.ui";
TextButton { Style: $Common.@DefaultButtonStyle; }
\`\`\`

### Templates
Declare reusable interface blocks as named expressions. Local expressions must appear before properties and children.

## Property Types

### Basic Types
- Boolean: Visible: true;
- Int: Height: 20;
- Float/Double/Decimal: Min: 0.2;
- String: Text: "Hi!";
- Char: PasswordChar: "*";

### Colors
- Hex: #rrggbb
- With alpha: #rrggbb(a.a) where alpha is 0-1
- Full hex alpha: #rrggbbaa

### Font Names
- "Default"
- "Secondary"
- "Mono"

### Paths
- UIPath: Relative paths like "../MyButton.png"

### Translation Keys
- %ui.general.cancel;

### Collections (Arrays)
\`\`\`
TextSpans: [(Text: "Hi", IsBold: true)]
\`\`\`

### Objects (Nested Properties)
\`\`\`
Anchor: (Height: 10, Width: 20);
\`\`\`

## Layout System

Every element has: container rectangle, anchor, padding, and LayoutMode.

### Anchor System

**Fixed Size:**
\`\`\`
Button { Anchor: (Width: 200, Height: 40); }
\`\`\`

**Positioning:**
\`\`\`
Label { Anchor: (Top: 10, Left: 20, Width: 100, Height: 30); }
\`\`\`

**Edge Anchoring:**
\`\`\`
Button { Anchor: (Bottom: 10, Right: 10, Width: 100, Height: 30); }
\`\`\`

**Stretching (fill container):**
\`\`\`
Group { Anchor: (Top: 0, Bottom: 0, Left: 0, Right: 0); }
Group { Anchor: (Full: 0); }
\`\`\`

### Padding

**Uniform:**
\`\`\`
Group { Padding: (Full: 20); }
\`\`\`

**Directional:**
\`\`\`
Group { Padding: (Top: 10, Bottom: 20, Left: 15, Right: 15); }
\`\`\`

**Shorthand:**
\`\`\`
Group { Padding: (Horizontal: 20, Vertical: 10); }
\`\`\`

### LayoutMode Values

| Mode | Description |
|------|-------------|
| Top | Vertical stack from top |
| Bottom | Vertical stack aligned to bottom |
| Left | Horizontal stack left to right |
| Right | Horizontal stack aligned to right |
| Center | Centers children horizontally |
| Middle | Centers children vertically |
| CenterMiddle | Horizontal stack, fully centered |
| MiddleCenter | Vertical stack, fully centered |
| Full | Absolute positioning via child anchors |
| TopScrolling | Vertical with scrollbar |
| BottomScrolling | Vertical aligned bottom with scrollbar |
| LeftScrolling | Horizontal with scrollbar |
| RightScrolling | Horizontal aligned right with scrollbar |
| LeftCenterWrap | Wrapping horizontal stack, rows centered |

### FlexWeight
Distributes remaining space proportionally:
\`\`\`
Group {
    LayoutMode: Left;
    Anchor: (Width: 600);
    Group { FlexWeight: 1; }  // 150px
    Group { FlexWeight: 2; }  // 300px
    Group { FlexWeight: 1; }  // 150px
}
\`\`\`

### Visibility
\`\`\`
Button { Visible: false; }
\`\`\`
Hidden elements are removed from layout calculations.

## Common Styling

### Importing Common Styles
\`\`\`
$Common = "Common.ui";
$Common.@TextButton { @Text = "My Button"; }
$Common.@Container { ... }
\`\`\`

For nested folders:
\`\`\`
$Common = "../Common.ui";
\`\`\`

### UI Gallery
The /ui-gallery command displays all common styles with live examples.

## Available UI Elements

ActionButton, AssetImage, BackButton, BlockSelector, Button, CharacterPreviewComponent,
CheckBox, CircularProgressBar, CodeEditor, ColorOptionGrid, ColorPicker, DropdownBox,
DynamicPane, FloatSlider, Group, ItemGrid, ItemIcon, Label, MenuItems, Panel,
ProgressBar, Slider, Sprite, TabNavigation, TextButton, TextField, ToggleButton,
and many specialized variants.

### Key Elements

**Label** — Text display
\`\`\`
Label { Text: "Hello World"; Style: (FontSize: 16); }
\`\`\`

**TextButton** — Clickable button with text
\`\`\`
TextButton { Text: "Click Me"; }
\`\`\`

**Group** — Container for layout
\`\`\`
Group { LayoutMode: Top; Padding: (Full: 10); }
\`\`\`

**Panel** — Visual container with background
\`\`\`
Panel { Anchor: (Width: 300, Height: 200); }
\`\`\`

**TextField** — Text input
\`\`\`
TextField { PlaceholderText: "Enter text..."; }
\`\`\`

**ItemGrid** — Grid for displaying items
\`\`\`
ItemGrid { Columns: 4; Rows: 7; }
\`\`\`

**ItemIcon** — Single item display
\`\`\`
ItemIcon { ItemId: "my_item"; }
\`\`\`

**Sprite** — Image display
\`\`\`
Sprite { Image: "path/to/image.png"; }
\`\`\`

**Slider** — Numeric slider
\`\`\`
Slider { Min: 0; Max: 100; Value: 50; }
\`\`\`

**CheckBox** — Boolean toggle
\`\`\`
CheckBox { Checked: true; }
\`\`\`

**ProgressBar** — Progress indicator
\`\`\`
ProgressBar { Value: 0.75; }
\`\`\`

**TabNavigation** — Tabbed content
\`\`\`
TabNavigation {
    // Tab definitions
}
\`\`\`

## VS Code Extension
Official VS Code extension provides syntax highlighting for .ui files (from Hypixel Studios marketplace).
`;
