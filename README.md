# Sambung Kata: Pasar Kata

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/viperboyz/word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/viperboyz/word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the make.fun bounty [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The game

A word-chain game in Bahasa Indonesia, played in 90 seconds. Start from the word **PASAR**;
every next word must begin with the last letter of the previous word, and must be a real word
from the built-in Indonesian word list.

- **Scoring:** each word scores its length × 10, multiplied by your combo (up to ×5 for five
  correct words in a row). Words with a rare letter (F J K Q V W X Z) earn +25 bonus points.
- **Wrong word:** −5 seconds and your combo breaks. A word that is too short, starts with the
  wrong letter, is not in the word list, or was already used all count as wrong — and the game
  tells you exactly why.
- **Hint:** the 💡 button shows one valid next word for −3 seconds.
- **Win the round:** the clock is the opponent. Chain as many words as you can before 90
  seconds run out; the end screen shows your score, chain length, longest word and best combo.

## Controls

Type letters to spell a word, **Enter** to submit, **Backspace** to delete, **Esc** to pause.
The hint button is clickable with the mouse.

## Play it

Serve `game/` with any static server (for example `node serve.ts`) and open
`http://localhost:8080` in desktop Chrome. No install, no network connection needed.
