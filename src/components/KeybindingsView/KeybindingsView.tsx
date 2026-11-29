import React from 'react'
import Paper from '@mui/material/Paper/index.js'
import Table from '@mui/material/Table/index.js'
import TableBody from '@mui/material/TableBody/index.js'
import TableCell from '@mui/material/TableCell/index.js'
import TableContainer from '@mui/material/TableContainer/index.js'
import TableRow from '@mui/material/TableRow/index.js'

const ElevatedPaper = (
  props: React.PropsWithChildren<Record<string, unknown>>
) => <Paper {...{ ...props, elevation: 6 }}>{props.children}</Paper>

const KeybindingsView = () => (
  <div className="KeybindingsView">
    <TableContainer {...{ component: ElevatedPaper }}>
      <Table aria-label="键盘快捷键">
        <TableBody>
          {[
            {
              label: '显示键盘快捷键（本页）',
              keybinding: 'Shift + ?',
            },
            { label: '开关侧边栏', keybinding: 'M' },
            { label: '结束这一天', keybinding: 'Shift + C' },
            { label: '按 <1-9> 序号切换页面', keybinding: '<1-9>' },
            { label: '下一个页面', keybinding: '右方向键' },
            { label: '上一个页面', keybinding: '左方向键' },
            { label: '农场统计', keybinding: 'S' },
            { label: '成就', keybinding: 'A' },
            { label: '农夫日志', keybinding: 'L' },
            { label: '价格事件', keybinding: 'E' },
            { label: '银行账户', keybinding: 'B' },
            { label: '设置', keybinding: ',' },
          ].map(({ label, keybinding }) => (
            <TableRow key={label}>
              <TableCell {...{ component: 'th', scope: 'row' }}>
                {label}
              </TableCell>
              <TableCell align="right">{keybinding}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    <h3>田地专用快捷键</h3>
    <TableContainer {...{ component: ElevatedPaper }}>
      <Table aria-label="键盘快捷键">
        <TableBody>
          {[
            { label: '放大', keybinding: '=' },
            { label: '缩小', keybinding: '-' },
          ].map(({ label, keybinding }) => (
            <TableRow key={label}>
              <TableCell {...{ component: 'th', scope: 'row' }}>
                {label}
              </TableCell>
              <TableCell align="right">{keybinding}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </div>
)

export default KeybindingsView
