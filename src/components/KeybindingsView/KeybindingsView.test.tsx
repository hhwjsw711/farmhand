import React from 'react'
import { render, screen } from '@testing-library/react'

import KeybindingsView from './KeybindingsView.js'

test('renders', () => {
  render(<KeybindingsView />)
  expect(screen.getByText('显示键盘快捷键（本页）')).toBeInTheDocument()
})

test('displays keyboard shortcuts table', () => {
  render(<KeybindingsView />)

  // Check for main keyboard shortcuts
  expect(screen.getByText('开关侧边栏')).toBeInTheDocument()
  expect(screen.getByText('M')).toBeInTheDocument()
  expect(screen.getByText('结束这一天')).toBeInTheDocument()
  expect(screen.getByText('Shift + C')).toBeInTheDocument()
})

test('displays field-specific shortcuts section', () => {
  render(<KeybindingsView />)

  expect(screen.getByText('田地专用快捷键')).toBeInTheDocument()
  expect(screen.getByText('放大')).toBeInTheDocument()
  expect(screen.getByText('=')).toBeInTheDocument()
  expect(screen.getByText('缩小')).toBeInTheDocument()
  expect(screen.getByText('-')).toBeInTheDocument()
})

test('renders tables with proper accessibility labels', () => {
  render(<KeybindingsView />)

  const tables = screen.getAllByLabelText('键盘快捷键')

  expect(tables).toHaveLength(2)
})
