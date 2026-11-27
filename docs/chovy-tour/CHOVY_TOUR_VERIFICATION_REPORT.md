# Chovy Portfolio Tour V2.1 verification

## Finished videos

| Check | Result |
|---|---|
| Both exports | Fully decoded every audio and video frame with FFmpeg and no decoding errors. Each export is 1920×1080, 30 fps, H.264/AAC, 7,032 frames, and 234.400 seconds. |
| Original narration | All 11 source MP3 hashes match the production baseline. Decoded audio in both V2.1 exports is sample-identical to the V2.0 Web export. Across the 11 scene windows in each export, the minimum zero-lag waveform correlation to the narration master was 0.99938. |
| Cue coverage | Compared 158 actual encoded frames at the start and midpoint of all 79 visual cues to the V2.1 renderer. Maximum mean RGB error was 1.763 on a 0–255 scale. Reviewed contact sheets across all 11 scenes and full-size standalone samples from expertise, workflows, dense CRM evidence, LeadSense, Pengpeng, and contact. |
| Focus and compositing | 548 assertions passed across cue boundaries, assets, wave isolation, focus timing, and viewport bounds. At eight crossing samples, replacing all presenter pixels left the foreground viewport and caption rail pixel-identical. |
| FlowDesk | Workflow 03 starts at about 1:41.20, Workflow 04 at 1:42.10, and custom fields at 1:42.83 in the encoded video. Each uses its own authentic capture at the existing cue. |
| Captions | The standalone export burns captions into the bottom rail. Chrome loaded the Web export's 87-cue English VTT and switched captions on and off. The VTT, SRT, and poster are byte-identical to V2.0. |

Large interface panels receive less enlargement to protect nearby content. Small targets can scale by up to 13%. The smallest labels already embedded in the source CRM screenshots still depend on the original capture resolution.

## Website

| Check | Result |
|---|---|
| TypeScript and production bundle | `npx tsc -b` and `npm run build` completed successfully. Vite reported a non-blocking bundle size warning. |
| Automated regressions | All 32 Node tests passed, including one-shot autoplay, denial with manual restart, mute, inquiry gating, and video priority. |
| Chrome autoplay and keyboard | A fresh homepage visit was blocked by Chrome's autoplay policy. The fallback stayed visible and pressing Enter started the real intro MP3 at the greeting. The permitted path and timing near one second were exercised through a controlled media transport. |
| Real MP3 playback | Both approved MP3s played in Chrome. Verified restart from zero, scroll-away and return, mute and resting mouth, one-click replay, post-intro inquiry, dismissal without audio interruption, and route cleanup. Controlled tests covered rapid toggling, simulated touch, missing audio, and saved mute on remount. |
| Real tour playback | Chrome played the new V2.1 Web MP4 and sought through all 11 chapters. Verified inline captions and toggle, volume and mute, retry after a deliberate missing-video fixture, and priority over both intro and inquiry. Pausing or ending the video did not restart Chovy. |
| Responsive layouts | 72 homepage layout combinations and 56 tour layout combinations passed. Checks included portrait and landscape sizes, mobile cloud separation, card alignment, chapter labels, the contact section, and 80%, 90%, 100%, and 125% CSS zoom simulations. |
| Baseline preservation and ZIP integrity | All three ZIPs passed CRC validation. Merging the Changed Files ZIP into the exact V2.0 baseline reproduces all 303 website files by SHA-256. The original case studies, contact implementation, mascot artwork and MP3s, and background files are unchanged. |

## Limits

- Chrome was the available browser. Physical iOS Safari, Messenger's embedded browser, native browser zoom, and native fullscreen were outside this verification. The viewport and zoom matrices ran in Chrome with simulated sizes and CSS zoom.
- Waveform comparison verifies preserved audio and timing. A complete real-time listening review was outside this run. Phrase subdivisions and mouth shapes use the inherited approximate timing.
- The work was performed locally. No GitHub push or deployment was made.
