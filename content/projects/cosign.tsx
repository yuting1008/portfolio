import CosignFlow from "@/content/projects/cosign-flow";

export default function Cosign() {
  return (
    <>
      <h2>The problem</h2>
      <p>
        Family and friends of Deaf people often want to learn some ASL, but a
        video can&apos;t tell you whether you signed a word correctly. Cosign
        lets you practice in front of a webcam and get an answer right away.
      </p>

      <h2>What I built</h2>
      <p>We were a team of four. I worked on:</p>
      <ul>
        <li>
          <strong>Backend and database.</strong> I built the SpacetimeDB
          database behind sign-in, XP, friends and the leaderboard, and
          connected it to our Python backend.
        </li>
        <li>
          <strong>Frontend.</strong> I worked on the design and implementation
          of every screen, from the landing page to the lesson and practice
          screens.
        </li>
        <li>
          <strong>Deployment.</strong> I set up the web app and the backend to
          run together on Vercel.
        </li>
      </ul>

      <h2>How it works</h2>
      <CosignFlow />
      <ol>
        <li>
          You watch a short clip of a Deaf signer, then sign the word back to
          your webcam.
        </li>
        <li>
          <a
            href="https://github.com/google-ai-edge/mediapipe"
            target="_blank"
            data-cursor-label="Visit"
            rel="noopener noreferrer"
          >
            MediaPipe
          </a>{" "}
          tracks your face, hands and body. The coordinates will be sent to the
          backend.
        </li>
        <li>
          A pretrained model compares your attempt with the 250 signs it knows.
          It counts only if the right sign is the top guess with at least 40%
          confidence, and it beats the second-highest score by at least 10
          percentage points.
        </li>
        <li>
          If your hands or face are out of view, the app will tell you how to
          fix.
        </li>
      </ol>

      <h2>Credits</h2>
      <p>
        The recognition model is{" "}
        <a
          href="https://huggingface.co/sign/kaggle-asl-signs-1st-place"
          target="_blank"
          data-cursor-label="Visit"
          rel="noopener noreferrer"
        >
          Hoyeol Sohn&apos;s winning entry
        </a>{" "}
        in Google&apos;s Isolated Sign Language Recognition competition. The
        sign videos come from{" "}
        <a
          href="https://signdata.cc.gatech.edu/view/datasets/popsign_v1_0/"
          target="_blank"
          data-cursor-label="Visit"
          rel="noopener noreferrer"
        >
          PopSign ASL v1.0
        </a>
        , by Georgia Tech and the Deaf Professional Arts Network.
      </p>
    </>
  );
}
