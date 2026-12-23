#!/bin/sh
# Lance une commande sans montrer sa sortie : les journaux de ce dépôt sont publics, le code d'AP Hub ne l'est pas.
# En cas d'échec, seulement les titres d'erreur (pas les extraits de code qui les suivent).
log=$(mktemp)
"$@" > "$log" 2>&1 && { echo "OK : $*"; exit 0; }
code=$?
echo "::error::Échec ($code) : $*"
grep -E '^(error|Error|ERROR|npm error)|FAILED|panicked at|^not ok|^ *✖' "$log" | cut -c1-200 | head -40
exit "$code"
