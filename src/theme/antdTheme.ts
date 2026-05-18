import type { ThemeConfig } from 'antd'

export const PRIMARY = '#8B5CF6'

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: PRIMARY,
    borderRadius: 8,
    fontFamily:
      "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },
  components: {
    Layout: {
      bodyBg: '#f5f6f8',
      footerBg: '#ffffff',
      headerBg: '#ffffff',
      siderBg: '#F5F5F5',
    },
    Menu: {
      itemBorderRadius: 8,
      itemMarginInline: 8,
      iconMarginInlineEnd: 12,
      itemSelectedBg: 'rgba(139, 92, 246, 0.08)',
      itemSelectedColor: PRIMARY,
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
    },
  },
}
