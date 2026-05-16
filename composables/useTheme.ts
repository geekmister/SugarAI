export const useTheme = () => {
  const colorMode = useColorMode()
  const toggleTheme = () => {
    colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark'
  }
  return {
    theme: colorMode.value,
    toggleTheme
  }
}
