import React from 'react'
import { render, screen } from '@testing-library/react'

import { testState } from '../../test-utils/index.js'

import { StatsView } from './StatsView.js'

vitest.mock('../../data/maps.js')

const defaultProps = testState({
  cowsTraded: 5,
  experience: 1500,
  farmName: 'Test Farm',
  historicalDailyLosses: [-100, -200, -50],
  historicalDailyRevenue: [500, 600, 300],
  itemsSold: {
    carrot: 25,
    corn: 15,
    potato: 10,
  },
  loansTakenOut: 2,
  profitabilityStreak: 3,
  record7dayProfitAverage: 250,
  recordProfitabilityStreak: 7,
  recordSingleDayProfit: 500,
  revenue: 10000,
  todaysLosses: -150,
  todaysRevenue: 400,
})

test('renders', () => {
  render(<StatsView {...defaultProps} />)
  expect(screen.getByText('Test Farm 农场')).toBeInTheDocument()
})

test('displays farmer information correctly', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('Test Farm 农场')).toBeInTheDocument()
  expect(screen.getByText('农场名称')).toBeInTheDocument()
  expect(screen.getByText('农夫等级')).toBeInTheDocument()
  expect(screen.getByText('农产品售出总数')).toBeInTheDocument()
})

test('displays financial records section', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('财务记录')).toBeInTheDocument()
  expect(screen.getByText('今日收入')).toBeInTheDocument()
  expect(screen.getByText('今日支出')).toBeInTheDocument()
  expect(screen.getByText('今日利润')).toBeInTheDocument()
})

test('displays correct revenue and loss values', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('$400.00')).toBeInTheDocument() // todaysRevenue
  expect(screen.getByText('$150.00')).toBeInTheDocument() // todaysLosses (absolute value)
})

test('calculates and displays correct profit', () => {
  render(<StatsView {...defaultProps} />)

  // Today's profit should be revenue - losses = 400 - (-150) = 250
  // Find the row with "Today's Profit" and check its value
  const profitRow = screen.getByText('今日利润').closest('tr')

  expect(profitRow).toHaveTextContent('$250.00')
})

test('displays profitability streak with correct singular/plural', () => {
  render(
    <StatsView {...testState({ ...defaultProps, profitabilityStreak: 1 })} />
  )
  expect(screen.getByText('1 天')).toBeInTheDocument()

  render(
    <StatsView {...testState({ ...defaultProps, profitabilityStreak: 5 })} />
  )
  expect(screen.getByText('5 天')).toBeInTheDocument()
})

test('displays record profitability streak with correct singular/plural', () => {
  render(
    <StatsView
      {...testState({ ...defaultProps, recordProfitabilityStreak: 1 })}
    />
  )
  expect(screen.getByText('1 天')).toBeInTheDocument()

  render(
    <StatsView
      {...testState({ ...defaultProps, recordProfitabilityStreak: 10 })}
    />
  )
  expect(screen.getByText('10 天')).toBeInTheDocument()
})

test('displays cows traded count', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('牛只交易')).toBeInTheDocument()
  expect(screen.getByText('5')).toBeInTheDocument()
})

test('displays loans taken out', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('贷款次数')).toBeInTheDocument()
  expect(screen.getByText('2')).toBeInTheDocument()
})

test('displays all-time total revenue', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('累计总收入')).toBeInTheDocument()
  expect(screen.getByText('$10,000.00')).toBeInTheDocument()
})

test('displays items sold section when items exist', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('售出物品')).toBeInTheDocument()
  expect(screen.getByText('胡萝卜')).toBeInTheDocument()
  expect(screen.getByText('25')).toBeInTheDocument()
  expect(screen.getByText('玉米')).toBeInTheDocument()
  expect(screen.getByText('15')).toBeInTheDocument()
})

test('does not display items sold section when no items sold', () => {
  render(<StatsView {...testState({ ...defaultProps, itemsSold: {} })} />)

  expect(screen.queryByText('售出物品')).not.toBeInTheDocument()
})

test('applies danger text styling when losses exceed revenue', () => {
  render(
    <StatsView
      {...testState({
        ...defaultProps,
        todaysRevenue: 100,
        todaysLosses: -200,
      })}
    />
  )

  const profitCell = screen.getByText('-$100.00').closest('td')

  expect(profitCell).toHaveClass('danger-text')
})

test('does not apply danger text styling when revenue exceeds losses', () => {
  render(
    <StatsView
      {...testState({
        ...defaultProps,
        todaysRevenue: 500,
        todaysLosses: -100,
      })}
    />
  )

  const profitCell = screen.getByText('$400.00').closest('td')

  expect(profitCell).not.toHaveClass('danger-text')
})

test('displays record single day profit', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('单日利润纪录')).toBeInTheDocument()
  expect(screen.getByText('$500.00')).toBeInTheDocument()
})

test('displays 7-day profit average', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('7 日平均利润')).toBeInTheDocument()
})

test('displays record 7-day profit average', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('纪录 7 日平均利润')).toBeInTheDocument()
  // Find the row with the record 7-day average and check its value
  const recordProfitRow = screen.getByText('纪录 7 日平均利润').closest('tr')

  expect(recordProfitRow).toHaveTextContent('$250.00')
})

test('renders tables with proper accessibility labels', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByLabelText('农夫统计')).toBeInTheDocument()
  expect(screen.getAllByLabelText('损益统计')).toHaveLength(2)
})

test('displays experience needed for next level', () => {
  render(<StatsView {...defaultProps} />)

  expect(screen.getByText('升到下一级所需经验')).toBeInTheDocument()
})

test('formats money quantities', () => {
  render(
    <StatsView
      {...testState({
        ...defaultProps,
        revenue: 1234567,
        todaysRevenue: 12345,
      })}
    />
  )

  expect(screen.getByText('$1,234,567.00')).toBeInTheDocument()
  expect(screen.getByText('$12,345.00')).toBeInTheDocument()
})
