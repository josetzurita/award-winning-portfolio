# 4. Fix the type layout

**Do:**
- Make the headline smaller and tighter than the first guess (for example 76 px down to 59 px on a 1440 screen), with line height about 1.0 and letter spacing -0.02em.
- Break lines by meaning, not by the box.
- Set the description small, one weight, and place it beside the last line of the headline or on a grid line, not stacked underneath by default.
- Body text 16 px or more, measure 45 to 70 characters.
- Scale with `clamp()`, so no size jumps.

**Check:** every text block starts on a shared grid line.
