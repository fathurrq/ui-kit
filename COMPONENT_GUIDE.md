# Component Usage Guide

## Quick Start

All components are located in the `/components` directory and can be imported like this:

```tsx
import { Button3D, Input3D, Card3D } from '@/components'
```

---

## Button3D

A 3D button with depth effect and shine animation.

### Props
```tsx
interface Button3DProps {
  variant?: 'default' | 'blue' | 'red'
  children: React.ReactNode
  // + all standard button HTML attributes
}
```

### Examples

```tsx
// Default button
<Button3D>Click Me</Button3D>

// Blue variant
<Button3D variant="blue">Submit</Button3D>

// Red variant with onClick
<Button3D 
  variant="red" 
  onClick={() => console.log('Clicked!')}
>
  Delete
</Button3D>

// Custom styling
<Button3D 
  style={{ width: '100%' }}
  className="my-custom-class"
>
  Full Width Button
</Button3D>
```

---

## ButtonGroup

Groups buttons together in a keyboard-style layout.

### Props
```tsx
interface ButtonGroupProps {
  children: React.ReactNode
  className?: string
}
```

### Examples

```tsx
// Simple group
<ButtonGroup>
  <Button3D>Left</Button3D>
  <Button3D>Middle</Button3D>
  <Button3D>Right</Button3D>
</ButtonGroup>

// Mixed variants
<ButtonGroup>
  <Button3D variant="blue">Yes</Button3D>
  <Button3D variant="red">No</Button3D>
</ButtonGroup>

// Icon buttons
<ButtonGroup>
  <Button3D>🏠</Button3D>
  <Button3D>⭐</Button3D>
  <Button3D>❤️</Button3D>
</ButtonGroup>
```

---

## Input3D

A text input with 3D depth effect and focus animation.

### Props
```tsx
interface Input3DProps {
  label?: string
  // + all standard input HTML attributes
}
```

### Examples

```tsx
// With label
<Input3D 
  label="Full Name" 
  type="text" 
  placeholder="John Doe" 
/>

// Without label
<Input3D 
  type="email" 
  placeholder="Enter your email" 
/>

// With value and onChange
<Input3D 
  label="Username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>

// Different input types
<Input3D 
  label="Password"
  type="password" 
  placeholder="Enter password" 
/>

<Input3D 
  label="Phone"
  type="tel" 
  placeholder="+1 (555) 000-0000" 
/>
```

---

## Checkbox3D

An animated checkbox with bounce effect.

### Props
```tsx
interface Checkbox3DProps {
  label: string // required
  // + all standard checkbox attributes (except 'type')
}
```

### Examples

```tsx
// Basic checkbox
<Checkbox3D label="I agree to terms" />

// Checked by default
<Checkbox3D 
  label="Subscribe to newsletter" 
  defaultChecked 
/>

// Controlled checkbox
<Checkbox3D 
  label="Remember me"
  checked={isChecked}
  onChange={(e) => setIsChecked(e.target.checked)}
/>

// Disabled checkbox
<Checkbox3D 
  label="Disabled option" 
  disabled 
/>
```

---

## Toggle3D

A smooth toggle switch component.

### Props
```tsx
interface Toggle3DProps {
  label: string // required
  // + all standard checkbox attributes (except 'type')
}
```

### Examples

```tsx
// Basic toggle
<Toggle3D label="Dark Mode" />

// Checked by default
<Toggle3D 
  label="Enable notifications" 
  defaultChecked 
/>

// Controlled toggle
<Toggle3D 
  label="Auto-save"
  checked={autoSave}
  onChange={(e) => setAutoSave(e.target.checked)}
/>

// With custom styling
<Toggle3D 
  label="Premium Features"
  style={{ marginBottom: '20px' }}
/>
```

---

## Card3D

A product card with image/emoji, tag, title, and description.

### Props
```tsx
interface Card3DProps {
  image?: string
  emoji?: string
  tag?: string
  title: string // required
  description?: string
  children?: React.ReactNode
  className?: string
}
```

### Examples

```tsx
// Card with emoji
<Card3D
  emoji="🎮"
  tag="NEW ARRIVAL"
  title="Game Controller"
  description="Ergonomic design with haptic feedback."
/>

// Card with image
<Card3D
  image="/product.jpg"
  tag="SALE"
  title="Wireless Headphones"
  description="Premium sound quality."
/>

// Card with custom content
<Card3D
  emoji="📱"
  title="Smartphone"
  description="Latest flagship device."
>
  <Button3D variant="blue" style={{ width: '100%' }}>
    Add to Cart
  </Button3D>
</Card3D>

// Minimal card
<Card3D
  emoji="⭐"
  title="Featured Item"
>
  <p>Custom content goes here</p>
</Card3D>
```

---

## FloatingActionButton

A floating action button with customizable position and tooltip.

### Props
```tsx
interface FloatingActionButtonProps {
  icon?: React.ReactNode
  tooltip?: string
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
  // + all standard button HTML attributes
}
```

### Examples

```tsx
// Default FAB (bottom-right)
<FloatingActionButton 
  tooltip="Create New"
  onClick={() => console.log('FAB clicked')}
/>

// Custom icon
<FloatingActionButton 
  icon="✏️"
  tooltip="Edit"
  position="bottom-left"
/>

// Different positions
<FloatingActionButton 
  icon="🔍"
  tooltip="Search"
  position="top-right"
/>

// Custom React element as icon
<FloatingActionButton 
  icon={<svg>...</svg>}
  tooltip="Custom Action"
/>

// Without tooltip
<FloatingActionButton 
  icon="❤️"
  onClick={handleLike}
/>
```

---

## Styling & Customization

### Using className

All components accept a `className` prop for custom styling:

```tsx
<Button3D className="my-button">
  Custom Styled
</Button3D>
```

### Using inline styles

All components accept a `style` prop:

```tsx
<Input3D 
  style={{ 
    marginBottom: '30px',
    maxWidth: '400px' 
  }}
/>
```

### CSS Variables

Customize the design system by overriding CSS variables:

```css
:root {
  --bg-color: rgb(83, 143, 55);
  --surface-top: rgb(255, 255, 238);
  --surface-side: rgb(229, 229, 199);
  --stroke: rgb(36, 38, 34);
  --shadow: rgb(140, 140, 140);
  
  --accent-blue-top: #a5d8ff;
  --accent-blue-side: #74c0fc;
  
  --accent-red-top: #ffc9c9;
  --accent-red-side: #ffa8a8;
  
  --accent-yellow-top: #fff3bf;
  --accent-yellow-side: #ffe066;
  
  --depth: 10px;
  --shadow-depth: 14px;
  --border-radius: 16px;
  --border-width: 2px;
}
```

---

## TypeScript Support

All components are fully typed with TypeScript. Import types as needed:

```tsx
import type { 
  Button3DProps, 
  Input3DProps, 
  Card3DProps 
} from '@/components'
```

---

## Best Practices

1. **Accessibility**: All form components support standard HTML attributes like `aria-label`, `disabled`, `required`, etc.

2. **Responsive Design**: Components are mobile-friendly by default. Use CSS Grid or Flexbox for layouts.

3. **Performance**: Components use CSS modules for scoped styling and optimal performance.

4. **Customization**: Prefer CSS variables for theme changes over modifying component styles directly.

---

## Common Patterns

### Form Example

```tsx
'use client'

import { useState } from 'react'
import { Input3D, Checkbox3D, Button3D } from '@/components'

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    agreed: false
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input3D
        label="Name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
      
      <Input3D
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      
      <Checkbox3D
        label="I agree to terms"
        checked={formData.agreed}
        onChange={(e) => setFormData({...formData, agreed: e.target.checked})}
      />
      
      <Button3D variant="blue" type="submit">
        Submit
      </Button3D>
    </form>
  )
}
```

### Product Grid Example

```tsx
import { Card3D, Button3D } from '@/components'

const products = [
  { id: 1, emoji: '🎮', title: 'Game Controller', tag: 'NEW' },
  { id: 2, emoji: '📱', title: 'Smartphone', tag: 'SALE' },
  { id: 3, emoji: '💻', title: 'Laptop', tag: 'HOT' },
]

export default function ProductGrid() {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px' 
    }}>
      {products.map(product => (
        <Card3D
          key={product.id}
          emoji={product.emoji}
          tag={product.tag}
          title={product.title}
          description="Amazing product description here."
        >
          <Button3D variant="blue" style={{ width: '100%' }}>
            Add to Cart
          </Button3D>
        </Card3D>
      ))}
    </div>
  )
}
```
