# Varianten för bygget i WSL (kopierat från heroes-tycoon/ios-linux 2026-12-20, som kom från mobilfabriken).
# Boat Games: Cruise Tycoon har bara en variant.
#   . ios-linux/variant.sh [cruise]     sätter VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
# APPNAMN = SwiftPM-produkten (körbara filen, modulen, ~/xt/<APPNAMN>, ~/xt/ut-<APPNAMN>/<APPNAMN>.ipa).
# APPID = appens Apple ID i App Store Connect.
VARIANT=${1:-cruise}
case "$VARIANT" in
  cruise) APPNAMN=CruiseTycoon; BUNDLE=io.eightbitcat.boatgamescruisetycoon; APPID=6851410035; NAMN="Boat Games: Cruise Tycoon"; SCHEMA=cruisetycoon ;;
  *) echo "okänd variant «$VARIANT» (cruise)" >&2; return 1 2>/dev/null || exit 1 ;;
esac
export VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
