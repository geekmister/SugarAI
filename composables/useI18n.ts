export const useI18nLocale = () => {
  const { locale } = useI18n()
  return { locale }
}
