!include "MUI2.nsh"

!macro customWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Добро пожаловать в VibeCode"
  !define MUI_WELCOMEPAGE_TEXT "VibeCode — твоя AI-студия для разработки. Установи приложение, чтобы начать создавать проекты."
  !insertmacro MUI_PAGE_WELCOME
!macroend

!macro customUnWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Удаление VibeCode"
  !define MUI_WELCOMEPAGE_TEXT "Спасибо, что попробовал VibeCode. Нажми «Далее», чтобы удалить приложение."
  !define MUI_UNFINISHPAGE_TITLE "Спасибо, что был с VibeCode!"
  !define MUI_UNFINISHPAGE_TEXT "Спасибо, что скачал VibeCode. Пусть следующие идеи превращаются в крутые проекты. Увидимся!"
  !insertmacro MUI_UNPAGE_WELCOME
!macroend
