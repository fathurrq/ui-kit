'use client'

import { 
  Button3D, 
  ButtonGroup, 
  Input3D, 
  Checkbox3D, 
  Toggle3D, 
  Card3D, 
  FloatingActionButton 
} from '@/components'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>Retro 3D UI Kit</h1>
        <p className={styles.subtitle}>A playful, cartoon-styled component library</p>
      </div>

      <div className={styles.container}>
        {/* Buttons Section */}
        <div className={styles.uikitCard}>
          <h2 className={styles.sectionTitle}>Interactive Buttons</h2>
          <div className={styles.buttonColumn}>
            <Button3D>Primary Action</Button3D>
            <Button3D variant="blue">Submit Form</Button3D>
            <Button3D variant="red">Delete Item</Button3D>
          </div>
        </div>

        {/* Button Groups Section */}
        <div className={styles.uikitCard}>
          <h2 className={styles.sectionTitle}>Button Groups</h2>
          <div className={styles.groupColumn}>
            <ButtonGroup>
              <Button3D>Left</Button3D>
              <Button3D>Middle</Button3D>
              <Button3D>Right</Button3D>
            </ButtonGroup>

            <ButtonGroup>
              <Button3D variant="blue">Yes</Button3D>
              <Button3D variant="red">No</Button3D>
            </ButtonGroup>
          </div>
        </div>

        {/* Form Controls Section */}
        <div className={styles.uikitCard}>
          <h2 className={styles.sectionTitle}>Form Controls</h2>
          <Input3D 
            label="Full Name" 
            type="text" 
            placeholder="John Doe" 
          />
          <Input3D 
            label="Email Address" 
            type="email" 
            placeholder="john@example.com" 
          />
          <div style={{ marginTop: '30px' }}>
            <Checkbox3D label="I agree to terms" />
            <Checkbox3D label="Subscribe to newsletter" defaultChecked />
          </div>
        </div>

        {/* Cards & Toggles Section */}
        <div className={styles.uikitCard}>
          <h2 className={styles.sectionTitle}>Cards & Toggles</h2>
          <Toggle3D label="Dark Mode" style={{ marginBottom: '30px' }} />
          
          <Card3D
            emoji="🎮"
            tag="NEW ARRIVAL"
            title="Game Controller"
            description="Ergonomic design with haptic feedback for immersive gaming."
          >
            <Button3D variant="blue" style={{ width: '100%', margin: 0 }}>
              Add to Cart
            </Button3D>
          </Card3D>
        </div>

        {/* Additional Examples Section */}
        <div className={styles.uikitCard}>
          <h2 className={styles.sectionTitle}>More Examples</h2>
          
          <Card3D
            emoji="📱"
            tag="TRENDING"
            title="Smartphone"
            description="Latest flagship with cutting-edge technology."
          >
            <Button3D style={{ width: '100%', margin: 0 }}>
              View Details
            </Button3D>
          </Card3D>
        </div>

        {/* Customization Examples */}
        <div className={styles.uikitCard}>
          <h2 className={styles.sectionTitle}>Customization</h2>
          
          <p style={{ marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>
            All components are fully customizable with TypeScript support. 
            You can pass custom className, styles, and all standard HTML attributes.
          </p>

          <ButtonGroup>
            <Button3D>🏠</Button3D>
            <Button3D variant="blue">⭐</Button3D>
            <Button3D variant="red">❤️</Button3D>
          </ButtonGroup>

          <Input3D 
            placeholder="Search..." 
            style={{ marginBottom: '20px' }}
          />
        </div>

        {/* Component Props Section */}
        <div className={styles.uikitCard} style={{ gridColumn: '1 / -1' }}>
          <h2 className={styles.sectionTitle}>Component API</h2>
          
          <div className={styles.apiGrid}>
            <div className={styles.apiCard}>
              <h3>Button3D</h3>
              <code>variant: 'default' | 'blue' | 'red'</code>
              <p>Extends all button HTML attributes</p>
            </div>

            <div className={styles.apiCard}>
              <h3>Input3D</h3>
              <code>label?: string</code>
              <p>Extends all input HTML attributes</p>
            </div>

            <div className={styles.apiCard}>
              <h3>Checkbox3D</h3>
              <code>label: string</code>
              <p>Extends all checkbox attributes</p>
            </div>

            <div className={styles.apiCard}>
              <h3>Toggle3D</h3>
              <code>label: string</code>
              <p>Extends all checkbox attributes</p>
            </div>

            <div className={styles.apiCard}>
              <h3>Card3D</h3>
              <code>emoji | image, tag?, title, description?</code>
              <p>Supports custom children content</p>
            </div>

            <div className={styles.apiCard}>
              <h3>FloatingActionButton</h3>
              <code>icon?, tooltip?, position?</code>
              <p>Position: bottom-right, bottom-left, etc.</p>
            </div>
          </div>
        </div>
      </div>

      <FloatingActionButton 
        tooltip="Create New Item"
        onClick={() => alert('FAB clicked!')}
      />
    </main>
  )
}
