# Local Thread — sibling build notes

**Direction:** a *neighborhood editorial rail*: fashion discovery should feel like browsing a beautifully stocked independent boutique rather than an online department store. The memorable cue is the oversized, italic serif headline paired with utilitarian catalogue labels and an earthy tactile image field.

## Tokens
- Paper `#F6F0E5`; supporting sand `#E7DCCB`; ink `#263438`; muted ink `#526064`
- Clay accent `#B9583C`; ocean accent `#5B8190`; sun note `#E7A24C`
- Display: **Fraunces** (600; tight tracking, italic for a key word)
- UI/body: **Manrope** (400–800); metadata: **DM Mono** (uppercase, 10px, `0.08em`)
- Motion: `220–550ms`, opacity / translate only; image hover uses a restrained 1.045 scale.

## Layout behavior
- Desktop: 4 product columns; editorial hero is 1.25/0.75. Mobile under 900px: 2 product columns, hero stacks, modal stacks. Maintain 20px outer mobile gutters.
- Filters are two horizontally scrollable pill rows on mobile. City and garment filters always combine with search.
- Never imply purchase: `Demo catalog — no commerce` is visible in the hero and footer.

## Demo data
| Label | City | Pieces |
| --- | --- | --- |
| Vera Studio | Jerusalem | The Silt Trouser, Stone Work Pant |
| Aman | Ramallah | Cobalt Field Shirt, Blue Room Dress |
| Mitra | Haifa | Sunday Jacket, Lightwell Coat |
| Nawa | Bethlehem | Riviera Dress, Quarry Top |

Images live in `/public/images/local-thread-[1..4].jpg` and are deliberately reused for this illustrative catalog. Product detail is a read-only overlay; only favorites, search, filters, and reset are interactive.