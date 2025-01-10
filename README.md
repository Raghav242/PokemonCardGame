# # quiz-07

Video: https://www.loom.com/share/6d454b2149c140b5a173a0842cb89cc8?sid=50125854-952f-4fb3-857c-400523125e93


In this quiz, you will build a Pokémon-themed memory game with the following functionality:
  - You will be provided with a basic structure of a memory game in React using Pokémon images.
  -	You should enhance the logic to fully implement the game functionality as described below.

Memory Game Logic
1. Move Counter:
  -	Implement a counter that tracks and displays the total number of moves made. Each time a card is flipped, the counter should increment.
2. Clearing Cards After Selection:
  -	Once two cards have been selected (flipped), clear the selection if they do not match. This means flipping them back over after a short delay.
3. Matching Cards:
  -	If two flipped cards match (i.e., they show the same Pokémon), keep them flipped and prevent further interactions with them.
4. Check for a Winner:
  -	After all cards have been matched and flipped, display a message using alert("you won!") to notify the player that they’ve completed the game.

Note on Edge Cases:
- Interaction During Timeout: You do not need to handle the edge case where users can click other cards while the setTimeout for flipping non-matching cards back is still running. Focus on the core game mechanics, and don’t worry about disabling interactions during this short delay.

## Grading Criteria (10 points)
Grading Criteria (10 points total)

1. Move Counter (1 points):
  -	Correctly implements a move counter that increments after every card is flipped.
  -	Displays the total number of moves.
2. Clear Non-Matching Cards (3 points):
  -	If two selected cards do not match, flip them back after a short delay.
  -	Ensure that only two cards are open at any given time.
3. Keep Matching Cards Flipped (4 points):
  -	If two selected cards match, keep them flipped permanently.
  -	Matching cards should no longer be clickable or interactable.
4. Winner Check (2 points):
  -	Detect when all cards have been successfully matched.
  -	Show an alert("you won!") when the game is completed.
