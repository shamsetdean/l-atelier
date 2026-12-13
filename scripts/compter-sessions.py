#!/usr/bin/env python3
"""Recalcule sessions.json : nombre de séances de répétition enregistrées par morceau.

Compte, sur chaque fiche morceau, les blocs audio « Atelier du ... » (lecteurs,
groupes de répétition et archives téléchargeables). Les audios originaux et les
emplacements « Audio à venir » ne sont pas comptés. Lancé automatiquement par
GitHub à chaque publication (.github/workflows/sessions.yml).
"""
import json
import re
from html.parser import HTMLParser
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
FICHIER = RACINE / "sessions.json"
VIDES = {"br", "img", "input", "meta", "link", "source", "hr", "wbr", "track"}
BLOCS = ("audio-block", "repet-group", "dl-archive-item")


class Blocs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.pile, self.blocs, self.courant = [], [], None

    def handle_starttag(self, tag, attrs):
        if tag in VIDES:
            return
        self.pile.append(tag)
        classes = (dict(attrs).get("class") or "").split()
        if self.courant is None and any(c in classes for c in BLOCS):
            self.courant = {"niveau": len(self.pile), "texte": ""}

    def handle_endtag(self, tag):
        if self.courant and len(self.pile) == self.courant["niveau"]:
            self.blocs.append(self.courant["texte"])
            self.courant = None
        if self.pile:
            self.pile.pop()

    def handle_data(self, data):
        if self.courant:
            self.courant["texte"] += data


def compter(page: Path) -> int:
    p = Blocs()
    p.feed(page.read_text(encoding="utf-8"))
    return sum(1 for t in p.blocs if re.search(r"Atelier du \d", " ".join(t.split())))


def main():
    actuel = json.loads(FICHIER.read_text(encoding="utf-8"))
    nouveau = {"_comment": "Calculé automatiquement à chaque publication par scripts/compter-sessions.py (ne pas modifier à la main)."}
    for cle in actuel:
        if cle.startswith("_"):
            continue
        page = RACINE / f"{cle}.html"
        nouveau[cle] = compter(page) if page.exists() else actuel[cle]
    FICHIER.write_text(json.dumps(nouveau, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for cle, n in nouveau.items():
        if not cle.startswith("_"):
            print(f"{cle}: {n}")


if __name__ == "__main__":
    main()
