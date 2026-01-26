#!/bin/bash

echo "=== Creating Professional Portfolio Structure ==="

# Navigate to project directory
cd ~/Desktop/PersonalPortfolio

# Install dependencies
echo "Installing dependencies..."
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install framer-motion react-icons react-intersection-observer
npm install -D @types/react @types/react-dom

# Create directory structure
echo "Creating directory structure..."
mkdir -p src/{assets,components,constants,styles} public

# Continue with the rest of your script...
