# Palace Media Assets

Drop your custom media files directly into this folder:

1. **Palace Doors Video:** `public/media/palace-doors.mp4`
   - Paused automatically on the first frame behind the glowing **"Tap to Enter"** button.
   - Plays once on tap, then smoothly cross-fades into the invitation.
2. **Soft Instrumental Music:** `public/media/instrumental.mp3`
   - Loops softly after the guest taps to enter, controlled by the corner mute button.

If either file is not present yet, the `/royal-wedding` page seamlessly uses an animated 3D royal palace-doors SVG/CSS sequence and a gentle Web Audio API ambient drone fallback.
