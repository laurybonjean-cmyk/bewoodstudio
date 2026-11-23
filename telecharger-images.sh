#!/usr/bin/env bash
# Télécharge une fois les photos depuis l'ancien site Wix vers assets/img/
# Usage : bash telecharger-images.sh
set -e
cd "$(dirname "$0")/assets/img"
curl -fsSL -o hero.jpg "https://static.wixstatic.com/media/0f7392_58244eff60c54bfa8bb2c33225b3c4ac~mv2.jpg/v1/fill/w_2000,h_1250,al_c,q_85/hero.jpg" && echo "✓ hero.jpg"
curl -fsSL -o atelier.jpg "https://static.wixstatic.com/media/08834c_b637e4a8e3654da6920c7931c43209ad~mv2.png/v1/fill/w_1400,h_1050,al_c,q_85/atelier.jpg" && echo "✓ atelier.jpg"
curl -fsSL -o signaletique.jpg "https://static.wixstatic.com/media/08834c_f9d0b5a54c5d4276962a1e30a58c1870~mv2.png/v1/fill/w_1000,h_1250,al_c,q_85/signaletique.jpg" && echo "✓ signaletique.jpg"
curl -fsSL -o decoration.jpg "https://static.wixstatic.com/media/08834c_cabf97ee63d1465db714f2e7a40c600e~mv2.png/v1/fill/w_1000,h_1250,al_c,q_85/decoration.jpg" && echo "✓ decoration.jpg"
curl -fsSL -o prototypage.jpg "https://static.wixstatic.com/media/08834c_09ce53e3275f45d99b45180182201f3f~mv2.png/v1/fill/w_1000,h_1250,al_c,q_85/prototypage.jpg" && echo "✓ prototypage.jpg"
curl -fsSL -o verres.jpg "https://static.wixstatic.com/media/08834c_8b80fda2468c4c788fe39faf98ad6257~mv2.png/v1/fill/w_1000,h_1250,al_c,q_85/verres.jpg" && echo "✓ verres.jpg"
curl -fsSL -o maquette.jpg "https://static.wixstatic.com/media/08834c_31a076e8d5ff4b9385bdb49a4a5b49d9~mv2.png/v1/fill/w_1000,h_1250,al_c,q_85/maquette.jpg" && echo "✓ maquette.jpg"
curl -fsSL -o bijoux.jpg "https://static.wixstatic.com/media/08834c_18f7af9fa52044648fb08f9af5718c8e~mv2.png/v1/fill/w_1000,h_1250,al_c,q_85/bijoux.jpg" && echo "✓ bijoux.jpg"
echo "Images téléchargées. Pensez à les committer : git add assets/img && git commit -m \"Ajout des images\""
