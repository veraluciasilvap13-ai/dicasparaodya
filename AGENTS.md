<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Determine delayed-offer visibility from VTurb playback events and its guarded currentTime getter, never a page-load timer; recheck on ready, visibility and fullscreen changes because mobile browsers suspend polling.
- Advertising head snippets (UTMify) are stored inert and activated on page load by the shared tracking starter together with the Meta Pixel, so one place controls when tracking starts; the page currently targets Brazil without a cookie banner, by owner request.
- Render tracking requirements against the real route tree in Vitest with jsdom; this catches wiring regressions that helper-only tests miss.
