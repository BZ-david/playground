#!/bin/sh

# Run lint
echo '📝 Running linter...'
if ! pnpm run lint; then
  echo '❌ Linting failed. Please fix the issues.'
  exit 1
fi

# Run TypeScript type-check
echo '🔎 Running TypeScript check...'
if ! pnpm tsc --noEmit; then
  echo '❌ TypeScript errors found. Please fix them.'
  exit 1
fi

# Run tests
echo '🧪 Running tests...'
if ! pnpm test:ci; then
  echo '❌ Tests failed. Please fix the issues.'
  exit 1
fi

echo '✅ Lint and type-check passed.'
