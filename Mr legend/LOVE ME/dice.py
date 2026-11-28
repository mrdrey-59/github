# from flask import Flask, render_template
# import random
# app = Flask(__name__)
# @app.route('/')
# def home():
#     dice1 = random.randint(1, 6)
#     dice2 = random.randint(1, 6)
#     return render_template("dice.html", dice1=dice1, dice2=dice2)
# app.run(debug=True)

# import random
# import time

# def roll_dice():
#     return random.randint(1, 6)

# print("DICE GAME")
# print("FIRST TO 20 WINS!\n")

# player_score = 0
# computer_score = 0

# while True:
#     input("Press ENTER to roll your dice...")
#     p_roll = roll_dice()
#     c_roll = roll_dice()

#     print(f"You rolled: {p_roll}")
#     time.sleep(0.5)
#     print(f"Computer rolled: {c_roll}\n")

#     player_score += p_roll
#     computer_score += c_roll
#     print(f"Score -> You: {player_score} | Computer {computer_score}\n")

#     if player_score >= 20 or computer_score >= 20:
#         break

#     if player_score > computer_score:
#         print("You win! Mr Legend")
#     elif player_score < computer_score:
#         print("Computer wins! Try again")
#     else:
#         print("It is a draw")

print('Hello Python')