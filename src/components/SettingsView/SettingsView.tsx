import React, { useRef, useState } from 'react'
import Button from '@mui/material/Button/index.js'
import Dialog from '@mui/material/Dialog/index.js'
import DialogActions from '@mui/material/DialogActions/index.js'
import DialogContent from '@mui/material/DialogContent/index.js'
import DialogTitle from '@mui/material/DialogTitle/index.js'
import Divider from '@mui/material/Divider/index.js'
import FormControl from '@mui/material/FormControl/index.js'
import FormControlLabel from '@mui/material/FormControlLabel/index.js'
import FormGroup from '@mui/material/FormGroup/index.js'
import FormLabel from '@mui/material/FormLabel/index.js'
import Switch from '@mui/material/Switch/index.js'
import Slider from '@mui/material/Slider/index.js'
import Tooltip from '@mui/material/Tooltip/index.js'

import FarmhandContext from '../Farmhand/Farmhand.context.js'
import { Div } from '../Elements/index.js'
import {
  NOTIFICATION_DURATION_MAX,
  NOTIFICATION_DURATION_MIN,
} from '../../constants.js'

import { RandomSeedInput } from './RandomSeedInput.js'

const SettingsView = ({
  allowCustomPeerCowNames,
  handleAllowCustomPeerCowNamesChange,
  handleClearPersistedDataClick,
  handleExportDataClick,
  handleImportDataClick,
  handleSaveButtonClick,
  handleNotificationDurationChange,
  handleShowNotificationsChange,
  handleUseAlternateEndDayButtonPositionChange,
  handleShowHomeScreenChange,
  showNotifications,
  notificationDuration,
  useAlternateEndDayButtonPosition,
  showHomeScreen,
}: {
  allowCustomPeerCowNames: boolean
  handleAllowCustomPeerCowNamesChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void
  handleClearPersistedDataClick: () => void
  handleExportDataClick: () => void
  handleImportDataClick: (results: any) => void
  handleSaveButtonClick: () => void
  handleNotificationDurationChange: (
    event: React.SyntheticEvent | Event,
    value: number | number[]
  ) => void
  handleShowNotificationsChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void
  handleUseAlternateEndDayButtonPositionChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void
  handleShowHomeScreenChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void
  showNotifications: boolean
  notificationDuration: number
  useAlternateEndDayButtonPosition: boolean
  showHomeScreen: boolean
}) => {
  const [isClearDataDialogOpen, setIsClearDataDialogOpen] = useState(false)
  const importFileInputRef = useRef<HTMLInputElement>(null)

  const handleImportFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const [file] = Array.from(event.target.files ?? [])

    // Cleared so that re-selecting the same file still fires onChange.
    event.target.value = ''

    if (file) {
      // handleImportDataClick expects [[readResult, file]] tuples (the shape
      // react-file-reader-input used to provide), but only uses the file.
      handleImportDataClick([[null, file]])
    }
  }

  return (
    <Div
      className="SettingsView"
      sx={{
        '& button': { margin: '0.5em' },
        '& fieldset': { display: 'block', margin: '0 auto', maxWidth: 400 },
        '& .button-row': {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        },
        '& .MuiFormControlLabel-root': { margin: '0.5em 0' },
      }}
    >
      <div className="button-row">
        <Button
          {...{
            color: 'primary',
            onClick: handleSaveButtonClick,
            variant: 'contained',
          }}
        >
          保存游戏
        </Button>
      </div>
      <Divider />
      <RandomSeedInput />
      <Divider />

      <FormControl variant="standard" component="fieldset">
        <FormLabel component="legend">选项</FormLabel>
        <FormGroup>
          <FormControlLabel
            control={
              <Switch
                color="primary"
                checked={useAlternateEndDayButtonPosition}
                onChange={handleUseAlternateEndDayButtonPositionChange}
                name="use-alternate-end-day-button-position"
              />
            }
            label="床铺按钮使用备用位置"
          />
          <FormControlLabel
            control={
              <Switch
                color="primary"
                checked={showNotifications}
                onChange={handleShowNotificationsChange}
                name="show-notifications"
              />
            }
            label="显示新通知"
          />
          <FormLabel component="legend">通知显示时长</FormLabel>
          <Slider
            aria-label="通知显示时长"
            marks
            min={NOTIFICATION_DURATION_MIN / 1000}
            max={NOTIFICATION_DURATION_MAX / 1000}
            onChange={handleNotificationDurationChange}
            sx={{ margin: '0 auto', width: '90%' }}
            value={notificationDuration / 1000}
            valueLabelDisplay="auto"
            valueLabelFormat={value => `${value} 秒`}
          />
          <FormControlLabel
            control={
              <Switch
                color="primary"
                checked={showHomeScreen}
                onChange={handleShowHomeScreenChange}
                name="show-home-screen"
              />
            }
            label="显示主页"
          />
          <FormControlLabel
            control={
              <Switch
                color="primary"
                checked={allowCustomPeerCowNames}
                onChange={handleAllowCustomPeerCowNamesChange}
                name="allow-custom-peer-cow-names"
              />
            }
            label="显示其他玩家命名的牛只自定义名字"
          />
        </FormGroup>
      </FormControl>

      <Divider />
      <div className="button-row">
        <Tooltip
          {...{
            placement: 'top',
            title: '将游戏数据保存为设备上的文件',
          }}
        >
          <Button
            {...{
              color: 'primary',
              onClick: handleExportDataClick,
              variant: 'contained',
            }}
          >
            导出游戏数据
          </Button>
        </Tooltip>
        <input
          ref={importFileInputRef}
          type="file"
          hidden
          onChange={handleImportFileChange}
        />
        <Tooltip
          {...{
            arrow: true,
            placement: 'top',
            title: '加载之前保存过的游戏数据',
          }}
        >
          <Button
            {...{
              color: 'primary',
              onClick: () => importFileInputRef.current?.click(),
              variant: 'contained',
            }}
          >
            导入游戏数据
          </Button>
        </Tooltip>
      </div>
      <Divider />
      <div className="button-row">
        <Button
          {...{
            color: 'primary',
            onClick: () => setIsClearDataDialogOpen(true),
            variant: 'contained',
          }}
        >
          删除游戏数据
        </Button>
      </div>

      <Dialog
        {...{
          className: 'Farmhand',
          open: isClearDataDialogOpen,
          onClose: () => setIsClearDataDialogOpen(false),
          maxWidth: 'xs',
        }}
      >
        <DialogTitle>删除游戏数据？</DialogTitle>
        <DialogContent dividers>
          <p>确定要删除游戏数据吗？此操作不可撤销。建议先导出游戏数据。</p>
          <DialogActions>
            <Button
              autoFocus
              {...{
                color: 'primary',
                onClick: () => setIsClearDataDialogOpen(false),
              }}
            >
              取消
            </Button>
            <Button
              {...{
                color: 'error',
                onClick: () => {
                  handleClearPersistedDataClick()
                  setIsClearDataDialogOpen(false)
                },
              }}
            >
              删除
            </Button>
          </DialogActions>
        </DialogContent>
      </Dialog>
    </Div>
  )
}

export { SettingsView }

export default function Consumer(
  props: Partial<Parameters<typeof SettingsView>[0]>
) {
  return (
    <FarmhandContext.Consumer>
      {({ gameState, handlers }) => (
        <SettingsView
          {...({
            ...gameState,
            ...handlers,
            ...props,
          } as Parameters<typeof SettingsView>[0])}
        />
      )}
    </FarmhandContext.Consumer>
  )
}
