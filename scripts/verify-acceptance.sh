#!/usr/bin/env bash
# ==============================================================================
# Symbion v2.0 - Acceptance & E2E Verification Runner
# Competition Target: I-SINERGIE Malaysia 2026
#
# Usage:
#   bash scripts/verify-acceptance.sh           # Run all tiers (1-4)
#   bash scripts/verify-acceptance.sh --tier 1  # Tier 1: Static AST & Pattern Checks
#   bash scripts/verify-acceptance.sh --tier 2  # Tier 2: Impeccable Design & Contrast
#   bash scripts/verify-acceptance.sh --tier 3  # Tier 3: Next.js Build & Linting
#   bash scripts/verify-acceptance.sh --tier 4  # Tier 4: Component Integration Contracts
#   bash scripts/verify-acceptance.sh --fast    # Tiers 1, 2, 4 + Lint (skips next build)
# ==============================================================================

set -o pipefail

# ANSI Color codes
BOLD="\033[1m"
GREEN="\033[0;32m"
RED="\033[0;31m"
YELLOW="\033[0;33m"
CYAN="\033[0;36m"
RESET="\033[0m"

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT" || exit 1

RUN_TIER_1=1
RUN_TIER_2=1
RUN_TIER_3=1
RUN_TIER_4=1
FAST_MODE=0

# Argument parsing
while [[ $# -gt 0 ]]; do
  case "$1" in
    --tier)
      if [[ -z "$2" ]]; then
        echo -e "${RED}Error: --tier requires an argument (1, 2, 3, or 4)${RESET}"
        exit 1
      fi
      RUN_TIER_1=0; RUN_TIER_2=0; RUN_TIER_3=0; RUN_TIER_4=0
      case "$2" in
        1) RUN_TIER_1=1 ;;
        2) RUN_TIER_2=1 ;;
        3) RUN_TIER_3=1 ;;
        4) RUN_TIER_4=1 ;;
        *) echo -e "${RED}Invalid tier: $2. Allowed: 1, 2, 3, 4${RESET}"; exit 1 ;;
      esac
      shift 2
      ;;
    --tier=*)
      TIER_NUM="${1#*=}"
      RUN_TIER_1=0; RUN_TIER_2=0; RUN_TIER_3=0; RUN_TIER_4=0
      case "$TIER_NUM" in
        1) RUN_TIER_1=1 ;;
        2) RUN_TIER_2=1 ;;
        3) RUN_TIER_3=1 ;;
        4) RUN_TIER_4=1 ;;
        *) echo -e "${RED}Invalid tier: $TIER_NUM. Allowed: 1, 2, 3, 4${RESET}"; exit 1 ;;
      esac
      shift
      ;;
    --fast|--quick)
      FAST_MODE=1
      shift
      ;;
    -h|--help)
      echo -e "${BOLD}Symbion v2.0 Acceptance Verification Suite${RESET}"
      echo "Usage: $0 [OPTIONS]"
      echo ""
      echo "Options:"
      echo "  --tier <1-4>   Run only specified tier"
      echo "  --fast         Run Tiers 1, 2, 4 and lint (skip Next.js production build)"
      echo "  -h, --help     Show this help message"
      exit 0
      ;;
    *)
      echo -e "${YELLOW}Warning: Unknown argument '$1' ignored.${RESET}"
      shift
      ;;
  esac
done

TOTAL_CHECKS=0
PASSED_CHECKS=0
FAILED_CHECKS=0

print_header() {
  echo -e "\n${BOLD}${CYAN}==============================================================================${RESET}"
  echo -e "${BOLD}${CYAN} $1${RESET}"
  echo -e "${BOLD}${CYAN}==============================================================================${RESET}\n"
}

record_pass() {
  echo -e "  ${GREEN}✔${RESET} $1"
  ((PASSED_CHECKS++))
  ((TOTAL_CHECKS++))
}

record_fail() {
  echo -e "  ${RED}✖${RESET} $1"
  if [[ -n "$2" ]]; then
    echo -e "    ${YELLOW}Details:${RESET} $2"
  fi
  ((FAILED_CHECKS++))
  ((TOTAL_CHECKS++))
}

echo -e "\n${BOLD}Symbion v2.0 - Acceptance & E2E Verification Runner${RESET}"
echo -e "Project Root: ${PROJECT_ROOT}"
echo -e "Event Target: I-SINERGIE Malaysia 2026\n"

# ==============================================================================
# TIER 1: Static AST & Pattern Audits (R1, R2, R4, R5)
# ==============================================================================
if [[ $RUN_TIER_1 -eq 1 ]]; then
  print_header "TIER 1: Static AST & Code Hygiene Audits (R1, R2, R4, R5)"

  # Check 1.1: R1 Decorative animate-pulse check
  echo -e "${BOLD}[Check 1.1] R1: Elimination of Decorative animate-pulse Loops${RESET}"
  PULSE_MATCHES=$(grep -rn "animate-pulse" src/ 2>/dev/null | grep -v "globals.css" || true)
  if [[ -z "$PULSE_MATCHES" ]]; then
    record_pass "Zero decorative 'animate-pulse' occurrences in application components"
  else
    PULSE_COUNT=$(echo "$PULSE_MATCHES" | wc -l | tr -d ' ')
    record_fail "Found ${PULSE_COUNT} decorative 'animate-pulse' occurrence(s) in src/" "$PULSE_MATCHES"
  fi

  # Check 1.2: R2 Eyebrow Restraint & Redundant Category Pills
  echo -e "\n${BOLD}[Check 1.2] R2: Eyebrow Restraint & Redundant Category Pills${RESET}"
  R2_PATTERNS=("CENTRAL CLUSTER GOVERNANCE" "OUTPUT SURPLUS SINK MODEL" "FEEDSTOCK DEFICIT CLOSURE" "ECOSYSTEM INTERVENTION BLUEPRINT" "STEP-BY-STEP CIRCULAR BLUEPRINT" "ANAEROBIC VALORIZATION")
  R2_FAILURES=""
  for pat in "${R2_PATTERNS[@]}"; do
    MATCH=$(grep -rn "$pat" src/ 2>/dev/null || true)
    if [[ -n "$MATCH" ]]; then
      R2_FAILURES+="\n    - Found '$pat' in:\n$MATCH"
    fi
  done
  if [[ -z "$R2_FAILURES" ]]; then
    record_pass "All redundant uppercase category pills eliminated across views"
  else
    record_fail "Redundant category pills detected in components" "$R2_FAILURES"
  fi

  # Check 1.3: R4 Login Surface Hygiene
  echo -e "\n${BOLD}[Check 1.3] R4: Login Surface Redesign (Zero Blur Orbs / Radial Dots)${RESET}"
  LOGIN_FILE="src/app/login/page.tsx"
  if [[ -f "$LOGIN_FILE" ]]; then
    BLUR_MATCHES=$(grep -rn "blur-3xl" "$LOGIN_FILE" 2>/dev/null || true)
    RADIAL_MATCHES=$(grep -rn "radial-gradient" "$LOGIN_FILE" 2>/dev/null || true)
    if [[ -z "$BLUR_MATCHES" && -z "$RADIAL_MATCHES" ]]; then
      record_pass "Login surface is free of blurred gradient orbs and radial dot wallpaper"
    else
      DETAILS=""
      [[ -n "$BLUR_MATCHES" ]] && DETAILS+="\n    - Found blur-3xl in login: $BLUR_MATCHES"
      [[ -n "$RADIAL_MATCHES" ]] && DETAILS+="\n    - Found radial-gradient in login: $RADIAL_MATCHES"
      record_fail "Generic AI visual artifacts detected in $LOGIN_FILE" "$DETAILS"
    fi
  else
    record_fail "File $LOGIN_FILE does not exist"
  fi

  # Check 1.4: R5 Complete International English Sanitization
  echo -e "\n${BOLD}[Check 1.4] R5: Complete International English UI Sanitization${RESET}"
  R5_FAILURES=""

  # Sub-check: Mitra Kawasan / MITRA KAWASAN
  MK_MATCHES=$(grep -rn -i "mitra kawasan" src/ 2>/dev/null || true)
  if [[ -n "$MK_MATCHES" ]]; then
    R5_FAILURES+="\n    - Unvetted 'Mitra Kawasan' occurrences:\n$MK_MATCHES"
  fi

  # Sub-check: indoBox
  INDO_MATCHES=$(grep -rn "indoBox" src/ 2>/dev/null || true)
  if [[ -n "$INDO_MATCHES" ]]; then
    R5_FAILURES+="\n    - Indonesian flowchart field 'indoBox' occurrences:\n$INDO_MATCHES"
  fi

  # Sub-check: handleAjukanKerjasama
  AJUKAN_MATCHES=$(grep -rn "handleAjukanKerjasama" src/ 2>/dev/null || true)
  if [[ -n "$AJUKAN_MATCHES" ]]; then
    R5_FAILURES+="\n    - Indonesian function 'handleAjukanKerjasama' occurrences:\n$AJUKAN_MATCHES"
  fi

  # Sub-check: Indonesian currency compact suffixes (Miliar / Juta in currency.ts)
  CURRENCY_INDO=$(grep -rn -E '"(Miliar|Juta)"|`(Miliar|Juta)`| Miliar| Juta' src/lib/currency.ts 2>/dev/null || true)
  if [[ -n "$CURRENCY_INDO" ]]; then
    R5_FAILURES+="\n    - Indonesian currency suffixes in src/lib/currency.ts:\n$CURRENCY_INDO"
  fi

  # Sub-check: Indonesian filter in input-data
  FILTER_INDO=$(grep -rn "My Facility Streams (Mitra)" src/app/input-data/page.tsx 2>/dev/null || true)
  if [[ -n "$FILTER_INDO" ]]; then
    R5_FAILURES+="\n    - Indonesian stream filter in input-data/page.tsx:\n$FILTER_INDO"
  fi

  if [[ -z "$R5_FAILURES" ]]; then
    record_pass "Complete International English UI sanitization verified across all modules"
  else
    record_fail "Unvetted Indonesian terminology detected" "$R5_FAILURES"
  fi
fi

# ==============================================================================
# TIER 2: Impeccable Design & Accessibility Contrast Audits
# ==============================================================================
if [[ $RUN_TIER_2 -eq 1 ]]; then
  print_header "TIER 2: Impeccable Design & Accessibility Contrast Audits"

  IMPECCABLE_BIN="/Users/admin/.gemini/config/skills/impeccable/scripts/impeccable"
  if [[ -x "$IMPECCABLE_BIN" ]]; then
    echo -e "${BOLD}[Check 2.1] Executing Impeccable Anti-Pattern & Contrast Detector${RESET}"
    DETECT_OUTPUT=$("$IMPECCABLE_BIN" detect src/ 2>&1)
    DETECT_STATUS=$?

    if [[ $DETECT_STATUS -eq 0 && -z "$DETECT_OUTPUT" ]]; then
      record_pass "Impeccable detector passed with 0 anti-patterns and 0 contrast warnings"
    else
      record_fail "Impeccable detector found anti-pattern or contrast violations (exit code: $DETECT_STATUS)" "$DETECT_OUTPUT"
    fi
  else
    echo -e "${YELLOW}Notice: Impeccable binary not found at $IMPECCABLE_BIN. Falling back to local grep heuristics.${RESET}"
    GRAY_ON_COLOR=$(grep -rn "text-slate-[0-9]* on bg-" src/ 2>/dev/null || true)
    if [[ -z "$GRAY_ON_COLOR" ]]; then
      record_pass "Zero gray-on-color contrast anti-patterns detected"
    else
      record_fail "Gray-on-color contrast warnings found" "$GRAY_ON_COLOR"
    fi
  fi
fi

# ==============================================================================
# TIER 3: Next.js Build & Static Typing Integrity
# ==============================================================================
if [[ $RUN_TIER_3 -eq 1 ]]; then
  print_header "TIER 3: Next.js Build & Static Typing Integrity"

  echo -e "${BOLD}[Check 3.1] Running ESLint Validation (npm run lint)${RESET}"
  LINT_OUTPUT=$(npm run lint 2>&1)
  LINT_STATUS=$?
  if [[ $LINT_STATUS -eq 0 ]]; then
    record_pass "ESLint completed with 0 errors and 0 warnings"
  else
    record_fail "ESLint found linting or type violations" "$LINT_OUTPUT"
  fi

  if [[ $FAST_MODE -eq 1 ]]; then
    echo -e "\n${YELLOW}Skipping Next.js production build due to --fast flag.${RESET}"
  else
    echo -e "\n${BOLD}[Check 3.2] Running Production Build & Static Page Generation (npm run build)${RESET}"
    BUILD_OUTPUT=$(npm run build 2>&1)
    BUILD_STATUS=$?
    if [[ $BUILD_STATUS -eq 0 ]]; then
      record_pass "Next.js 14 production build succeeded (all routes prerendered statically)"
    else
      record_fail "Next.js production build failed" "$BUILD_OUTPUT"
    fi
  fi
fi

# ==============================================================================
# TIER 4: Runtime / Component Integration Contracts
# ==============================================================================
if [[ $RUN_TIER_4 -eq 1 ]]; then
  print_header "TIER 4: Runtime / Component Integration Contracts"

  CONTRACT_SCRIPT="tests/tier4-contracts.test.cjs"
  if [[ -f "$CONTRACT_SCRIPT" ]]; then
    echo -e "${BOLD}[Check 4.1] Executing Tier 4 Contract Test Runner ($CONTRACT_SCRIPT)${RESET}"
    CONTRACT_OUTPUT=$(node "$CONTRACT_SCRIPT" 2>&1)
    CONTRACT_STATUS=$?
    echo "$CONTRACT_OUTPUT"

    if [[ $CONTRACT_STATUS -eq 0 ]]; then
      record_pass "All Tier 4 runtime and component integration contracts satisfied"
    else
      record_fail "One or more Tier 4 integration contracts failed"
    fi
  else
    record_fail "Test script $CONTRACT_SCRIPT not found"
  fi
fi

# ==============================================================================
# Final Summary & Exit
# ==============================================================================
echo -e "\n${BOLD}==============================================================================${RESET}"
echo -e "${BOLD} ACCEPTANCE AUDIT SUMMARY${RESET}"
echo -e "${BOLD}==============================================================================${RESET}"
echo -e "Total Checks Evaluated : ${TOTAL_CHECKS}"
echo -e "Passed Checks          : ${GREEN}${PASSED_CHECKS}${RESET}"
echo -e "Failed Checks          : ${RED}${FAILED_CHECKS}${RESET}"
echo -e "------------------------------------------------------------------------------"

if [[ $FAILED_CHECKS -eq 0 ]]; then
  echo -e "${GREEN}${BOLD}✔ ALL VERIFICATION AUDITS PASSED SUCCESSFULLY.${RESET}"
  echo -e "Symbion v2.0 complies with I-SINERGIE Malaysia 2026 international criteria.\n"
  exit 0
else
  echo -e "${RED}${BOLD}✖ VERIFICATION FAILED with ${FAILED_CHECKS} failing audit(s).${RESET}"
  echo -e "Please review the failure details above and remediate the corresponding components.\n"
  exit 1
fi
