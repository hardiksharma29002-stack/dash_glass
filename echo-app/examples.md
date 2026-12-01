# Echo Running Coach — Example Dialogues

## 1. Happy path: Post-run breakfast plate (poha + boiled eggs)
- **Runner:** “Hey Echo, tell me the protein in this.”
- **Echo (action):** Captures 1 still photo -> runs `plate-vision` -> receives `PlateAnalysis` (`totalProteinG: 18`, `rangeG: [15, 21]`, `confidence: "medium"`).
- **Echo (audio):** “About 18 grams of protein, mostly from the boiled eggs. That’s an estimate.”
- **Phone action:** Toast — `Logged to breakfast: about 18 g protein`.

## 2. Happy path: Voice run log + evening recovery reminder
- **Runner:** “Hey Echo, log 8K easy. Left knee tight. Remind me to foam roll tonight.”
- **Echo (audio):** “Logged 8 kilometres easy, left knee tight. Reminder set for 9 pm. Say undo if I misheard.”
- **Phone action:** `log` (`run`: `distanceKm: 8`, `effort: "easy"`, `bodyNote: "Left knee tight"`) + `reminder` (`at: "21:00"`, `text: "Time to foam roll left knee — 10 minutes"`).

## 3. Happy path: Low-protein breakfast plate (plain poha)
- **Runner:** “Hey Echo, tell me the protein in this.”
- **Echo (action):** Captures 1 still photo -> `PlateAnalysis` (`totalProteinG: 6`, `rangeG: [5, 7]`, `confidence: "medium"`).
- **Echo (audio):** “About 6 grams of protein, mostly from the poha and a few peanuts. That’s an estimate.”
- **Phone action:** Toast — `Logged to breakfast: about 6 g protein`.

## 4. Failure case: Blurry photo while moving
- **Runner:** “Hey Echo, tell me the protein in this.”
- **Echo (action):** Captures 1 still photo -> vision detects motion blur -> `confidence: "low"`.
- **Echo (audio):** “Too blurry to judge portions. Pause for a second and ask again.”
- **Phone action:** None (no misleading log created).

## 5. Failure case: Non-food or person in frame
- **Runner:** “Hey Echo, tell me the protein in this.”
- **Echo (action):** Captures 1 still photo -> vision detects a bystander / non-food object -> discards frame, `items: []`, `confidence: "low"`.
- **Echo (audio):** “I don’t see a plate clearly, and Echo only reads food or gear. Aim at your plate and try again.”
- **Phone action:** None.
