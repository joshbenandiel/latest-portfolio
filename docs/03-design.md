# Design

## Principles

1. **Bold, then clear.** A large greeting and an animated anime-style character make the first impression. The projects follow straight after.
2. **Easy to scan, worth reading.** Headings alone should tell the story.
3. **Scrolling drives the motion.** Scroll effects respond to the visitor. Text is never hidden while waiting for an animation.

## Site map

```text
/                    Home
/404                 Not found
```

## Home page, in order

| Section | Contents | Scroll effect |
| --- | --- | --- |
| Header | Logo and name, links to Projects, About and Contact, blueprint switch (on phones the switch floats at the bottom right) | Stays at the top |
| Introduction | Large greeting with your name, animated character, one-sentence statement, availability, contact button | The greeting splits apart, the character looks from side to side, and the floating shapes glide apart |
| Projects | One full screen per project in its own color: summary, role, platforms, stack, artwork. "Selected projects" is a small label above the first one, so the work comes before any title screen. From 1024px, the project icons sit in the header while a project is on the screen: they show which one, and link to the rest | The first project rises over the pinned introduction. Each screen tilts up into place while its app flies together in 3D. It stays while pieces of the app lift out, then sinks back under the next one (pinned from 1024px; on phones only the app moves) |
| How I work | Design, Build, Launch | One 3D app screen changes as you scroll: a design being arranged, then lines of code, then the finished website and phone app (from 768px) |
| About | Statement, skills, recent experience | Words brighten as you read |
| Contact | Message, email, GitHub, LinkedIn, and a two-tap form (kind of work, web or mobile) that writes a message the visitor can edit. Also closes every other page. | The panel grows into place and the 3D envelope turns to face the visitor (from 768px) |

## Color

All colors come from the character artwork. The site is always dark: deep navy with a soft teal glow on the left and a violet glow on the right. The main gradient runs teal, blue, violet, the same way as the light in the artwork. It appears only on the logo, the name in the greeting, the contact button, and in the contact section on the title, the progress bar and the send button. Cyan is for links, hover and keyboard focus only. Header links are white until hovered.

| Token | Value | Use |
| --- | --- | --- |
| `bg` | `#0C1424` | Page background, and text on the gradient |
| `surface` | `#141E35` | Cards |
| `text` | `#EEF4FC` | Main text |
| `muted` | `#A0B2CF` | Secondary text |
| `border` | `#283854` | Decorative dividers |
| `accent` | `#6FE5EC` | Links, hover, focus |
| `gradient` | `clay-teal`, `clay-blue`, `clay-violet` | Name, contact button, contact title, progress bar and send button |

Colors for 3D objects and the panels behind them. The teal and violet also color the character's key lights and sparks.

| Token | Value | Use |
| --- | --- | --- |
| `clay-mist` | `#DFEAF8` | Objects |
| `clay-violet` | `#9B72F0` | Objects, project panel |
| `clay-blue` | `#4B8FF2` | Objects, project panel |
| `clay-teal` | `#4FDDE4` | Objects, project panel |
| `clay-ink` | `#1B2542` | Objects |

## Typography

| Use | Font | Size |
| --- | --- | --- |
| Greeting | Bricolage Grotesque, 800, capitals | 16% of the screen width on phones, 15% from 768px, up to 28% of the screen height or 288px |
| "Selected projects" label | Instrument Sans, 600 | Body size |
| Name in the header | Bricolage Grotesque, 700 | 24px, from 768px only |
| Section title | Bricolage Grotesque, 700 | 40px to 96px |
| Project title | Bricolage Grotesque, 700 | 36px to 64px, up to 96px on screens of at least 1280 by 840px |
| Lead text | Either font | 24px to 44px |
| Small heading | Bricolage Grotesque, 700 | 28px to 36px |
| Body | Instrument Sans, 400 | 17px to 18px, line height 1.6 |
| Small text | Instrument Sans, 500 | 15px |

The greeting uses the first name only and is sized to fit "Hi, I'm Josh" on one line. The full name is in the header and page title. If the name changes, adjust `--size-display`.

The logo is a glowing J between code brackets, in teal, blue and violet (`docs/art/logo-original.webp`). The site uses `public/art/logo.webp`, the same artwork without its background. The full name follows in plain text color. The brackets open a little every 4 seconds, and when hovered or focused. On phones only the mark is shown, because the name does not fit.

Both fonts are open source and served from our own site. Body text is at most 60 characters wide.

## Layout

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Corner radius: 32px for cards and project screens, 24px for panels inside them
- Maximum content width: 1280px
- Page margins: 20px on phones, 32px from 768px
- Designed for 360px wide first, then extended at 768px. The introduction puts its text beside the character only on wide screens (5:4 or wider)

## Character

- The original illustration (`docs/art/developer-original.webp`) is split into the person and the floating shapes. Its room is not used, so that attention stays on the person.
- The person (`public/art/developer.webp`) stands in the center of the introduction and is brought to life by code that moves parts of the picture. It is not a 3D model, so it can turn its head a little but cannot show its side or back.
- It breathes, blinks, types, and turns its head and eyes toward the cursor. Its hair sways and light runs through the neon lines. It smiles, talks and types faster when the contact button is hovered or focused. Scrolling turns its head from side to side.
- It is animated on phones too. Reduced-motion visitors and browsers without WebGL 2 get a still image.
- It responds to visitors. Hovering it makes it talk for a moment, then keep an open smile. A click or tap makes it blink, talk and sends a ring of light through the neon. When the visitor types, its fingers strike the matching side of the keyboard. Nothing typed is stored or sent. Tapping its keyboard does the same.
- A speech bubble shows while it talks. Hovers and taps go through the lines in `SPEECH` (`src/constants/text.ts`), and the contact button has its own line. The lines only repeat what the page already says, so screen readers skip them.
- The floating shapes move away from the cursor, and spin off and return when clicked or tapped.
- Scrolling through the introduction moves the shapes apart: each glides outward and up at its own speed while turning slowly, and never crosses the person. Scrolling back returns them to their places.
- These reactions are extras, so nothing on the page depends on them. They are off with reduced motion.
- The floating shapes are separate images, placed around the person as in the original and further apart on wide screens. Their positions are in `src/constants/holograms.ts`.
- If the illustration changes, it must be split again and the positions in `src/components/character/shader.ts` measured again.

## 3D objects

- Everything is built in code, with smooth shapes, soft light and no outlines. The edges are lit in teal and violet.
- From 768px, the objects are live 3D. They sway. The app screen in "How I work" is built from eight blocks that fly between their places in the design, the code and the finished app (`src/components/three/ScreenStory.tsx`).
- The envelope in the contact section follows the form (`src/components/three/LetterStory.tsx`). It starts closed, opens after the first answer, and its letter is written as questions are answered. Opening the email closes it and sends it flying, then a new one takes its place. A chat bubble, a website and a phone circle it, and the scene leans toward the mouse. It is decoration: the form says everything in text.
- Phones get still images that float gently. Reduced-motion visitors get still images that do not move. Browsers without WebGL get still images.

## Project screens

- Each project fills the screen with a dark shade of its own color: violet, blue, teal, then indigo (violet mixed with blue). A bright circle behind the app uses the full color. From 1024px the app is on the right, then on the left, in turns.
- The app is made of flat layers: a browser window, a phone, two icons and four pieces of the window. The browser places them in real 3D, so they overlap and turn like objects.
- What lifts out belongs to the project: drinks leave the shop, people come forward in the video room, horses run along the track, homes leave the list.
- The app leans toward the mouse.
- With reduced motion, the screens follow each other normally and the app stands still with its pieces lifted.

## Project demos

A button on each project picture swaps the picture for a small demo. The cross brings the picture back.

| Card | Demo |
| --- | --- |
| Online drinks store | Drinks fly from the shelf into a crate that holds six. Ordering sends the crate off, and an empty one comes in |
| Live social app | A voice room with three scripted guests. Reactions float up from the visitor, and everyone hops |
| Betting games | Pick one of four horses and watch a race of about 10 seconds. The least likely horses earn the most points. Nothing can be lost |
| Property listings | A map of nine homes. Homes that do not match the price and bedrooms sink into the ground. A button flies to the matching homes, one by one |

- All demos share one frame: a message, the 3D scene, large controls, and a note with a button or a total (`src/components/demos/DemoPanel.tsx`).
- The controls are ordinary buttons and a slider, so everything works with a keyboard and the 3D scene is only a picture of the result.
- Unlike the other 3D scenes, they also run on phones, because the visitor asked for them. With reduced motion, everything jumps to its result. Without WebGL, the project picture takes the place of the scene and the controls still work.
- A demo pauses while it is off the screen or under the next project.

## Blueprint mode

- The switch is a dark glass circle showing only a code sign (`</>`). Its name is for screen readers and shows as a tooltip. A thin arc in the main gradient travels slowly around its edge, so it is noticed without words. On hover or keyboard focus it glows teal and the sign turns `accent`. When on, it is drawn like the rest of the blueprint: the arc stops and becomes a still `accent` ring with a soft glow, and the code sign turns `accent`. With reduced motion the arc stands still.
- The switch turns the finished page into a blueprint: a grid, outlined titles, thin boxes around text, and pictures, 3D objects and the character drawn as lines. A line of light sweeps down the screen while it changes. With reduced motion, or in browsers without view transitions, it changes at once.
- Each main part gets a label with its component name and real size. Picking a label opens a panel with a short explanation, the tools, the measurements and a few lines of its code, with a link to the file on GitHub.
- A hint says how to open a tag, until the visitor opens one. The tags do not move, because that slowed down scrolling.
- The panel closes with its button, with Escape, or when its part scrolls out of view.
- Everything on the page keeps working in this mode. It is off again after a reload.

## Generated images

- The project pictures (`store.webp`, `social.webp`, `games.webp` and `property.webp`) are drawn in `docs/art/covers.html`, as 1200 by 1200 images with a transparent background. They show invented app screens in the site colors, with no real brands. The same drawings are cut into layers in `public/art/store/` and the other three folders. The site shows the layers. The whole pictures are for search engines and for browsers without WebGL.
- The share picture (`public/social/home.jpg`) is drawn in `docs/art/social.html`, as a 1200 by 630 image with the character.
- The line drawings in `public/art/lines/` are the pictures from `public/art/` with only their edges kept, in the accent color. Blueprint mode shows them.
- The tab icon (`src/app/icon.png`) and the phone home screen icon (`src/app/apple-icon.png`) show the logo on the page background.
- The images in `public/art/`, `public/social/` and the icons in `src/app/` do not update by themselves. Render them again whenever an object, the character or their colors change.
- Live scenes stop drawing when scrolled out of view.
## Motion

- Hover and focus changes take 150ms. Artwork may take 300ms.
- Scroll effects use transforms, opacity and color only, so the page never shifts.
- There is no pause button. It was removed on 16 December 2026 by request. Visitors stop the movement with the reduced-motion setting on their device.
- With reduced motion, nothing is pinned, stacked or moved, and all content is in its final state.
- No custom cursors, text typing effects or particles behind the page. The sparks belong to the character artwork.

## Accessibility

Target: WCAG 2.2 level AA, with one known exception: criterion 2.2.2 asks for a way on the page to pause movement that runs by itself.

- Text contrast of at least 4.5:1
- Everything works with a keyboard, and focus is always visible, including on project screens that were covered: tabbing to one scrolls back to it
- A skip link, correct landmarks and headings in order
- Useful alternative text on screenshots
- Touch targets of at least 44px for main actions
- No loss of content at 200% zoom
