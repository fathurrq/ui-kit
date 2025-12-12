# Retro 3D UI Kit

A playful, cartoon-styled React component library built with Next.js and TypeScript. Features beautiful 3D effects, smooth animations, and a retro aesthetic.

## 🎨 Components

- **Button3D** - Interactive 3D buttons with variants (default, blue, red)
- **ButtonGroup** - Keyboard-style button grouping
- **Input3D** - Text inputs with 3D depth effect
- **Checkbox3D** - Animated checkboxes with bounce effect
- **Toggle3D** - Smooth toggle switches
- **Card3D** - Product cards with image/emoji support
- **FloatingActionButton** - Animated FAB with customizable position

## 🚀 Getting Started

### Installation

```bash
npm install
# or
yarn install
```

### Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the component showcase.

## 📖 Usage

Import components from the components directory:

```tsx
import { Button3D, Input3D, Card3D } from '@/components'

export default function MyPage() {
  return (
    <div>
      <Button3D variant="blue">Click Me</Button3D>
      <Input3D label="Name" placeholder="Enter your name" />
      <Card3D 
        emoji="🎮"
        title="Product"
        description="Description here"
      />
    </div>
  )
}
```

## 🎯 Component Props

### Button3D
- `variant`: 'default' | 'blue' | 'red'
- Extends all standard button HTML attributes

### Input3D
- `label`: Optional label text
- Extends all standard input HTML attributes

### Checkbox3D
- `label`: Checkbox label (required)
- Extends all standard checkbox attributes

### Toggle3D
- `label`: Toggle label (required)
- Extends all standard checkbox attributes

### Card3D
- `emoji` or `image`: Display content
- `tag`: Optional tag label
- `title`: Card title (required)
- `description`: Optional description
- `children`: Custom content

### FloatingActionButton
- `icon`: Custom icon (default: '+')
- `tooltip`: Tooltip text
- `position`: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'

## 🎨 Customization

All components support:
- Custom `className` for additional styling
- Inline `style` prop
- All standard HTML attributes for their respective elements

## 🌈 Design Tokens

CSS variables available for customization:

```css
--bg-color: rgb(83, 143, 55);
--surface-top: rgb(255, 255, 238);
--surface-side: rgb(229, 229, 199);
--stroke: rgb(36, 38, 34);
--accent-blue-top: #a5d8ff;
--accent-red-top: #ffc9c9;
--depth: 10px;
--border-radius: 16px;
```

## 📦 Build

```bash
npm run build
# or
yarn build
```

## 🛠️ Tech Stack

- Next.js 14
- React 18
- TypeScript
- CSS Modules

## 📄 License

MIT
