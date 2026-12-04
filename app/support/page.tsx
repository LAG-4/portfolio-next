export const metadata = {
  title: "LearnAI support",
  description: "Help and contact for the LearnAI: AI Course for Work app.",
};

export default function SupportPage() {
  return (
    <article>
      <header className="page-heading">
        <span className="eyebrow">LearnAI</span>
        <h1>Support.</h1>
        <p>Help with LearnAI: AI Course for Work</p>
      </header>
      <div className="prose">
        <p>
          Questions, problems or ideas? Email me at{" "}
          <a href="mailto:aryan@lagaryan.click?subject=LearnAI%20support">aryan@lagaryan.click</a>.
        </p>

        <div>
          <h2>Get Pro back on a new phone</h2>
          <p>
            Open the app, go to Profile and tap <strong>Restore purchases</strong>. Use the same Apple ID or Google
            account you bought Pro with. Your lesson progress is stored only on your old phone, so it does not move
            across.
          </p>
        </div>

        <div>
          <h2>Cancel or change your subscription</h2>
          <ul>
            <li>
              iPhone or iPad: Settings → your name → Subscriptions → LearnAI. Or in the app: Profile → Manage
              subscription.
            </li>
            <li>Android: Google Play → profile picture → Payments and subscriptions → Subscriptions → LearnAI.</li>
          </ul>
          <p>
            Cancel at least 24 hours before the trial or current period ends to avoid the next charge. Refunds are
            handled by Apple or Google.
          </p>
        </div>

        <div>
          <h2>The 1:1 AI audit</h2>
          <p>
            After you buy the audit in the app, email me a few lines about your work and the times that suit you. I
            reply with a Google Meet link. Lost the email? Profile → 1:1 AI audit → Email Aryan to pick a time.
          </p>
        </div>

        <div>
          <h2>Privacy and terms</h2>
          <p>
            Read the <a href="/privacy-policy">privacy policy</a> and the <a href="/terms">terms of use</a>.
          </p>
        </div>
      </div>
    </article>
  );
}
