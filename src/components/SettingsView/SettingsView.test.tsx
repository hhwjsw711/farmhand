import React from 'react'
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { noop } from '../../utils/noop.js'

import { SettingsView } from './SettingsView.js'

const defaultProps = {
  allowCustomPeerCowNames: false,
  handleAllowCustomPeerCowNamesChange: noop,
  handleClearPersistedDataClick: noop,
  handleExportDataClick: noop,
  handleImportDataClick: noop,
  handleSaveButtonClick: noop,
  handleNotificationDurationChange: noop,
  handleShowNotificationsChange: noop,
  handleUseAlternateEndDayButtonPositionChange: noop,
  handleShowHomeScreenChange: noop,
  showNotifications: true,
  notificationDuration: 6000,
  useAlternateEndDayButtonPosition: false,
  showHomeScreen: false,
}

test('renders', () => {
  render(<SettingsView {...defaultProps} />)
  expect(screen.getByText('保存游戏')).toBeInTheDocument()
})

test('displays all main buttons', () => {
  render(<SettingsView {...defaultProps} />)

  expect(screen.getByText('保存游戏')).toBeInTheDocument()
  expect(screen.getByText('导出游戏数据')).toBeInTheDocument()
  expect(screen.getByText('导入游戏数据')).toBeInTheDocument()
  expect(screen.getByText('删除游戏数据')).toBeInTheDocument()
})

test('displays options form with all switches', () => {
  render(<SettingsView {...defaultProps} />)

  expect(screen.getByText('选项')).toBeInTheDocument()
  expect(screen.getByText('床铺按钮使用备用位置')).toBeInTheDocument()
  expect(screen.getByText('显示新通知')).toBeInTheDocument()
  expect(screen.getByText('显示主页')).toBeInTheDocument()
  expect(
    screen.getByText('显示其他玩家命名的牛只自定义名字')
  ).toBeInTheDocument()
})

test('handles save button click', async () => {
  const user = userEvent.setup()
  const handleSaveButtonClick = vitest.fn()

  render(
    <SettingsView
      {...defaultProps}
      handleSaveButtonClick={handleSaveButtonClick}
    />
  )

  const saveButton = screen.getByText('保存游戏')

  await user.click(saveButton)

  expect(handleSaveButtonClick).toHaveBeenCalledTimes(1)
})

test('handles export button click', async () => {
  const user = userEvent.setup()
  const handleExportDataClick = vitest.fn()

  render(
    <SettingsView
      {...defaultProps}
      handleExportDataClick={handleExportDataClick}
    />
  )

  const exportButton = screen.getByText('导出游戏数据')

  await user.click(exportButton)

  expect(handleExportDataClick).toHaveBeenCalledTimes(1)
})

test('shows correct switch states based on props', () => {
  render(
    <SettingsView
      {...defaultProps}
      showNotifications={false}
      useAlternateEndDayButtonPosition={true}
      showHomeScreen={true}
      allowCustomPeerCowNames={true}
    />
  )

  const switches = screen.getAllByRole('checkbox')

  expect(switches[0]).toBeChecked() // useAlternateEndDayButtonPosition
  expect(switches[1]).not.toBeChecked() // showNotifications
  expect(switches[2]).toBeChecked() // showHomeScreen
  expect(switches[3]).toBeChecked() // allowCustomPeerCowNames
})

test('handles switch toggling', async () => {
  const user = userEvent.setup()
  const handleShowNotificationsChange = vitest.fn()
  const handleUseAlternateEndDayButtonPositionChange = vitest.fn()
  const handleShowHomeScreenChange = vitest.fn()
  const handleAllowCustomPeerCowNamesChange = vitest.fn()

  render(
    <SettingsView
      {...defaultProps}
      handleShowNotificationsChange={handleShowNotificationsChange}
      handleUseAlternateEndDayButtonPositionChange={
        handleUseAlternateEndDayButtonPositionChange
      }
      handleShowHomeScreenChange={handleShowHomeScreenChange}
      handleAllowCustomPeerCowNamesChange={handleAllowCustomPeerCowNamesChange}
    />
  )

  const switches = screen.getAllByRole('checkbox')

  await user.click(switches[0])
  expect(handleUseAlternateEndDayButtonPositionChange).toHaveBeenCalledTimes(1)

  await user.click(switches[1])
  expect(handleShowNotificationsChange).toHaveBeenCalledTimes(1)

  await user.click(switches[2])
  expect(handleShowHomeScreenChange).toHaveBeenCalledTimes(1)

  await user.click(switches[3])
  expect(handleAllowCustomPeerCowNamesChange).toHaveBeenCalledTimes(1)
})

test('handles notification duration changes', async () => {
  const user = userEvent.setup()
  const handleNotificationDurationChange = vitest.fn()

  render(
    <SettingsView
      {...defaultProps}
      handleNotificationDurationChange={handleNotificationDurationChange}
    />
  )

  const slider = screen.getByRole('slider')

  await user.click(slider)
  await user.keyboard('{ArrowRight}')

  expect(handleNotificationDurationChange).toHaveBeenCalled()
})

test('opens delete confirmation dialog when delete button is clicked', async () => {
  const user = userEvent.setup()

  render(<SettingsView {...defaultProps} />)

  const deleteButton = screen.getByText('删除游戏数据')

  await user.click(deleteButton)

  expect(await screen.findByText('删除游戏数据？')).toBeInTheDocument()
  expect(
    await screen.findByText(
      '确定要删除游戏数据吗？此操作不可撤销。建议先导出游戏数据。'
    )
  ).toBeInTheDocument()
})

test('closes delete confirmation dialog when cancel is clicked', async () => {
  const user = userEvent.setup()

  render(<SettingsView {...defaultProps} />)

  const deleteButton = screen.getByText('删除游戏数据')

  await user.click(deleteButton)

  // Wait for dialog to open
  await screen.findByText('删除游戏数据？')

  const cancelButton = screen.getByText('取消')

  await user.click(cancelButton)

  // Wait for dialog to close
  await waitForElementToBeRemoved(() => screen.queryByText('删除游戏数据？'))
  expect(screen.queryByText('删除游戏数据？')).not.toBeInTheDocument()
})

test('handles game data deletion confirmation from user', async () => {
  const user = userEvent.setup()
  const handleClearPersistedDataClick = vitest.fn()

  render(
    <SettingsView
      {...defaultProps}
      handleClearPersistedDataClick={handleClearPersistedDataClick}
    />
  )

  const deleteButton = screen.getByText('删除游戏数据')

  await user.click(deleteButton)

  // Wait for dialog to open
  await screen.findByText('删除游戏数据？')

  const doItButton = screen.getByText('删除')

  await user.click(doItButton)

  expect(handleClearPersistedDataClick).toHaveBeenCalledTimes(1)
  // Wait for dialog to close
  await waitForElementToBeRemoved(() => screen.queryByText('删除游戏数据？'))
  expect(screen.queryByText('删除游戏数据？')).not.toBeInTheDocument()
})

test('displays tooltips for export and import buttons', async () => {
  const user = userEvent.setup()

  render(<SettingsView {...defaultProps} />)

  const exportButton = screen.getByText('导出游戏数据')

  await user.hover(exportButton)

  expect(
    await screen.findByText('将游戏数据保存为设备上的文件')
  ).toBeInTheDocument()

  const importButton = screen.getByText('导入游戏数据')

  await user.hover(importButton)

  expect(
    await screen.findByText('加载之前保存过的游戏数据')
  ).toBeInTheDocument()
})

test('passes a selected import file to handleImportDataClick', async () => {
  const user = userEvent.setup()
  const handleImportDataClick = vi.fn()
  const { container } = render(
    <SettingsView {...defaultProps} {...{ handleImportDataClick }} />
  )
  const file = new File(['{}'], 'farmhand.json', { type: 'application/json' })
  const input = container.querySelector('input[type=file]') as HTMLInputElement

  await user.upload(input, file)

  expect(handleImportDataClick).toHaveBeenCalledWith([[null, file]])
  expect(input.value).toBe('')
})

test('Import Game Data button opens the file picker', async () => {
  const user = userEvent.setup()
  const { container } = render(<SettingsView {...defaultProps} />)
  const input = container.querySelector('input[type=file]') as HTMLInputElement
  const clickSpy = vi.spyOn(input, 'click')

  await user.click(screen.getByText('导入游戏数据'))

  expect(clickSpy).toHaveBeenCalled()
})
