import CoachCueScreens from "@/content/projects/coachcue-screens";

export default function CoachCue() {
  return (
    <>
      <h2>The problem</h2>
      <p>
        Coaches notice more than they have time to say. The high school soccer
        coach we interviewed has about one minute between drills for 29 players.
        Players told us that a quick &ldquo;don&apos;t force the pass&rdquo;
        from the sideline doesn&apos;t tell them which pass the coach meant.
      </p>

      <h2>What I built</h2>
      <p>
        We were a team of four, and I worked on the iOS app. It covers the
        coach&apos;s whole flow: planning a session, recording voice notes
        during practice, and reviewing each player&apos;s feedback before
        it&apos;s sent.
      </p>

      <h2>What we learned</h2>
      <p>
        We observed a squash practice and interviewed two coaches and two soccer
        players. Three things shaped the design:
      </p>
      <ul>
        <li>
          <strong>Coaches want less data.</strong> The squash coach told us,
          &ldquo;I don&apos;t need 50 different metrics for every player.&rdquo;
          Each draft has one strength and one or two corrections.
        </li>
        <li>
          <strong>Coaches need the final say.</strong> When we asked the soccer
          coach about using AI for coaching, he said, &ldquo;I don&apos;t trust
          it.&rdquo; AI only writes the draft, and the coach approves every note
          before it&apos;s sent.
        </li>
        <li>
          <strong>Players need to see the moment.</strong> They struggled to
          find the play behind a comment in their footage. Each note comes with
          a clip that starts 15 seconds before the coach spoke.
        </li>
      </ul>

      <h2>How it works</h2>
      <CoachCueScreens />

      <h2>Challenges</h2>
      <ul>
        <li>
          <strong>Transcription failed silently.</strong> The microphone was set
          up incorrectly, so Whisper never received any audio. We fixed the
          microphone code.
        </li>
        <li>
          <strong>Clips were matched to the wrong player.</strong> The model
          didn&apos;t have enough context, so we added each player&apos;s name
          and distinguishing characteristics to the prompt.
        </li>
        <li>
          <strong>Clip summaries were inaccurate.</strong> The model works from
          still frames, and we were sending too few. Sending more made the
          summaries much more accurate.
        </li>
      </ul>

      <h2>What&apos;s still simulated</h2>
      <p>
        CoachCue is designed to use a second phone as the sideline camera. In
        this prototype, pairing that phone and starting or stopping its
        recording are simulated because of limited time and budget.
      </p>
    </>
  );
}
