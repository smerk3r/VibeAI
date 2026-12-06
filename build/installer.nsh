!include "MUI2.nsh"
!include "nsDialogs.nsh"

!macro customWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Добро пожаловать в VibeCode"
  !define MUI_WELCOMEPAGE_TEXT "VibeCode — твоя AI-студия для разработки. Установи приложение, чтобы начать создавать проекты."
  !insertmacro MUI_PAGE_WELCOME
!macroend

!macro customUnWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Удаление VibeCode"
  !define MUI_WELCOMEPAGE_TEXT "Спасибо, что попробовал VibeCode. Нажми «Далее», чтобы удалить приложение. В конце тебя будет ждать последнее сообщение от нашей команды."
  !insertmacro MUI_UNPAGE_WELCOME
!macroend

!macro customUninstallPage
  UninstPage custom un.VibeCodeThankYouPage
!macroend

Function un.VibeCodeThankYouPage
  !insertmacro MUI_HEADER_TEXT "Спасибо, что был с VibeCode!" "Мы рады, что ты попробовал наш AI Coding Studio."
  nsDialogs::Create 1018
  Pop $0
  ${NSD_CreateLabel} 0 8u 100% 30u "Спасибо, что скачал VibeCode!"
  Pop $1
  ${NSD_CreateLabel} 0 42u 100% 42u "Пусть следующие идеи превращаются в крутые проекты. Увидимся!"
  Pop $2
  nsDialogs::Show
FunctionEnd
