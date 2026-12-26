export const metadata = {
  title: "LearnAI privacy policy",
  description: "How the LearnAI: AI Course for Work app handles your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <article>
      <header className="page-heading">
        <span className="eyebrow">LearnAI</span>
        <h1>Privacy policy.</h1>
          <p>Last updated December 21, 2026</p>
      </header>
      <div className="prose">
        <p>
          This policy covers the mobile app <strong>LearnAI: AI Course for Work</strong> (“LearnAI”, “the app”) on
          iPhone, iPad and Android, made by Aryan Gupta (“I”, “me”). The short version: there are no accounts, no ads
          or ad tracking. Your learning progress stays on your phone. RevenueCat handles purchase verification and
          purchase analytics.
        </p>

        <div>
          <h2>1. What stays on your device</h2>
          <p>Everything you enter or earn in the app is saved only on your device:</p>
          <ul>
            <li>
              the name you type in, your job role, the tasks and goals you pick, and your AI plan. Your name is also
              printed on your certificate, which is made on your phone and shared only if you choose to;
            </li>
            <li>your lesson progress, streak, XP and the time-saved estimate.</li>
          </ul>
          <p>
            The app keeps this information on your device. If you send an audit booking email, the draft can include
            your name and job. Deleting the app deletes the local data. The prompts you try during missions go to the
            AI apps you choose, each of which has its own privacy policy.
          </p>
        </div>

        <div>
          <h2>2. Purchases</h2>
          <p>
            LearnAI Pro is a subscription sold through the Apple App Store or Google Play. Apple or Google take the
            payment; I never see your card or bank details. To check whether you have Pro and to restore purchases, the
            app uses{" "}
            <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">
              RevenueCat
            </a>
            . RevenueCat receives a random ID created by the app (not your name or email), your purchase and
            subscription status from Apple or Google, your device type, operating system, app version, country and IP
            address. LearnAI uses RevenueCat to verify purchases, manage access, restore subscriptions and understand
            purchase activity through RevenueCat’s reporting. RevenueCat also handles the one-time audit purchase.
          </p>
        </div>

        <div>
          <h2>2a. The 1:1 AI audit</h2>
          <p>
            If you buy the audit, you book it by sending me an email from your own email app. The app fills in a
            draft for you to edit; nothing is sent until you press send. I receive what you choose to write (usually
            your name, email address, your job, the tasks you want help with and times that suit you) plus your
            RevenueCat reference. I use that reference to verify the purchase associated with your email. The call
            happens on Google Meet, under{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google’s privacy policy
            </a>
            . I don’t record calls. I use these details only to arrange and run your session and to follow up on it,
            and I delete the emails within 12 months of the call, or sooner if you ask.
          </p>
        </div>

        <div>
          <h2>3. The Discover tab</h2>
          <p>
            To show new tools and tips, the app downloads them from LearnAI’s server, hosted on{" "}
            <a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer">
              Netlify
            </a>
            . Like any website, the server sees your IP address and basic request details (time, app version) in
            short-lived logs. Nothing in the request identifies you, and it is not linked to your progress.
          </p>
        </div>

        <div>
          <h2>3a. Optional usage counts</h2>
          <p>
            In versions with Share usage counts you can opt in during setup or in Profile. LearnAI sends
            action names and platform to our Cloudflare service for daily totals of launches, plan creation,
            lesson starts and completions, Pro and audit screens, purchase attempts and outcomes, restores
            and unavailable plans. No name, job, prompt, answer, lesson content, purchase reference or
            installation ID is included. Turn this off in Profile at any time.
          </p>
          <p>
            The course website counts views and store clicks by broad referral source and campaign.
            It uses no visitor identifiers and respects Do Not Track and Global Privacy Control.
            Network providers process IP addresses to deliver requests and limit abuse.
            Store links carry campaign labels for aggregate store reports.
          </p>
        </div>

        <div>
          <h2>4. What LearnAI does not do</h2>
          <ul>
            <li>No sign-up or account.</li>
            <li>No advertising and no ad tracking.</li>
            <li>No automatic lesson reporting or crash-reporting tools.</li>
            <li>No selling or sharing of personal data.</li>
            <li>No access to your contacts, photos, camera, microphone or location.</li>
          </ul>
          <p>
            If any of this changes (for example, adding crash reports), this page will be updated before the app
            update ships.
          </p>
        </div>

        <div>
          <h2>5. Links to other apps and websites</h2>
          <p>
            Lessons and the Discover tab link to AI apps and websites run by other companies. When you open one, its own
            privacy policy applies.
          </p>
        </div>

        <div>
          <h2>6. Children</h2>
          <p>
            LearnAI is made for adults learning to use AI at work. It is not directed at children under 13, and I do
            not knowingly collect personal data from children.
          </p>
        </div>

        <div>
          <h2>7. Your choices and rights</h2>
          <p>
            You can delete your progress at any time by deleting the app. You can cancel a subscription in your Apple
            ID or Google Play settings. Depending on where you live (for example under India’s DPDP Act, the GDPR, or
            US state laws), you may have rights to access or delete data held about you. For the purchase data held by
            RevenueCat, email me and I will arrange its deletion.
          </p>
        </div>

        <div>
          <h2>8. Changes</h2>
          <p>
            If this policy changes, the new version will be posted on this page with a new date. This version is
            effective from December 21, 2026.
          </p>
        </div>

        <div>
          <h2>9. Contact</h2>
          <p>Questions or requests about privacy:</p>
          <div>
            <a href="mailto:aryan@lagaryan.click">aryan@lagaryan.click</a>
          </div>
        </div>
      </div>
    </article>
  );
}
