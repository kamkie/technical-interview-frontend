import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import { Tabs } from './Tabs'

function AccountTabs() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <Tabs
      activeTab={activeTab}
      ariaLabel="Account"
      idPrefix="account"
      onTabChange={setActiveTab}
      tabs={[
        { id: 'profile', label: 'Profile', panel: 'Personal details' },
        { id: 'language', label: 'Language', panel: 'Display language' },
        { id: 'theme', label: 'Theme', panel: 'Color scheme' },
      ]}
    />
  )
}

describe('Tabs keyboard navigation', () => {
  it.each([
    ['Profile', 'ArrowLeft', 'Theme', 'Color scheme'],
    ['Theme', 'ArrowRight', 'Profile', 'Personal details'],
    ['Language', 'ArrowRight', 'Theme', 'Color scheme'],
    ['Language', 'Home', 'Profile', 'Personal details'],
    ['Language', 'End', 'Theme', 'Color scheme'],
  ])('moves from %s with %s to %s', (from, key, to, content) => {
    render(<AccountTabs />)
    const start = screen.getByRole('tab', { name: from })
    fireEvent.click(start)
    start.focus()

    expect(fireEvent.keyDown(start, { key })).toBe(false)

    const selected = screen.getByRole('tab', { name: to, selected: true })
    const panel = screen.getByRole('tabpanel', { name: to })
    expect(selected).toHaveFocus()
    expect(selected).toHaveAttribute('tabindex', '0')
    expect(start).toHaveAttribute('tabindex', '-1')
    expect(selected).toHaveAttribute('aria-controls', panel.id)
    expect(panel).toHaveTextContent(content)
  })

  it('lets Tab leave the tab list without changing the selection', () => {
    render(<AccountTabs />)
    const active = screen.getByRole('tab', { name: 'Profile' })
    active.focus()

    expect(fireEvent.keyDown(active, { key: 'Tab' })).toBe(true)
    expect(active).toHaveAttribute('aria-selected', 'true')
  })
})
