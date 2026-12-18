# 5. Let the photo fill the screen

**Do:** the best photograph runs edge to edge, `100svh`, `object-fit: cover`. Set `object-position` separately for phone and desktop so the building stays whole.

**Readability:** darken only where words sit: a soft gradient from the top for the header and from the bottom for the headline. Never wash the whole picture.

**Code:** `next/image` with `fill`, `sizes="100vw"`, eager loading and high fetch priority. It is the largest paint.

**Check:** resize from phone to wide. No roof, tower or face of the building is cut.
