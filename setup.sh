#!/bin/bash

# Setup script for Retro 3D UI Kit

echo "🎨 Setting up Retro 3D UI Kit..."

# Load nvm if available
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  . "$NVM_DIR/nvm.sh"
  nvm use 20 2>/dev/null || nvm use 18 2>/dev/null || nvm use 16 2>/dev/null
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if installation was successful
if [ $? -eq 0 ]; then
  echo "✅ Installation complete!"
  echo ""
  echo "🚀 To start the development server, run:"
  echo "   npm run dev"
  echo ""
  echo "📖 Then open http://localhost:3000 in your browser"
else
  echo "❌ Installation failed. Please try running 'npm install' manually."
  echo ""
  echo "If you encounter issues, make sure you have Node.js 16+ installed."
fi
