import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

export const waitForBoot = () =>
  waitFor(() => {
    expect(
      screen.getByText('第 1 天', {
        exact: false,
        selector: '.day-and-progress-container span',
      })
    ).toBeInTheDocument()
  })

export const endDay = async () => {
  const endDayButton =
    await screen.findByLabelText('结束这一天：保存进度并推进游戏。')

  await userEvent.click(endDayButton)
}

export const previousView = async () => {
  const previousViewButton = await screen.findByLabelText('上一个视图')

  await userEvent.click(previousViewButton)
}

export const nextView = async () => {
  const nextViewButton = await screen.findByLabelText('下一个视图')

  await userEvent.click(nextViewButton)
}

export const getItemByName = async (itemName: string) => {
  const header = await screen.findByText(itemName)
  const item = header.closest('.Item')

  if (!item) {
    throw new Error(`Could not find item with name: ${itemName}`)
  }
  return item
}
