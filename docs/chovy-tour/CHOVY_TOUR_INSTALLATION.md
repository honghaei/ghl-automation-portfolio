# Install Chovy Portfolio Tour V2.1

## Update an existing V2.0 checkout in GitHub Desktop

1. In GitHub Desktop, open your portfolio repository and choose **Repository → Show in Explorer** or **Show in Finder**.
2. Extract `Portfolio_Chovy_Tour_V2_1_Changed_Files.zip` in a separate folder. It opens directly to `docs`, `public`, `src`, and `tests`.
3. Copy those four folders into the repository root next to `package.json`. Merge the folders and replace their matching files. Review any existing local edits to those files in GitHub Desktop before replacing them.
4. From the repository root, run `npm ci`, then `npm run build`. Run `npm run dev` and open the localhost address printed in the terminal. Refresh once if your browser cached the V2.0 tour. The V2.1 player requests the Web MP4 with a new cache key.
5. Verify the homepage voice control and open a later chapter such as **FlowDesk** to see the new focus effect. GitHub Desktop shows the changed files for local review.

## Use the other downloads

- **Complete Source ZIP** contains the whole portfolio under `ghl-automation-portfolio`. Extract it separately and run the same commands from that folder.
- **Web MP4** is already in both website ZIPs under `public/assets/chovy-tour/`. It uses the existing `Chovy_Portfolio_Guided_Tour.vtt` for selectable English captions.
- **Standalone Final MP4** includes visible captions in the video. Play it directly.
- **Production Source ZIP** contains the audio, authentic captures, cue map, and renderer. Its README gives the rebuild commands.
