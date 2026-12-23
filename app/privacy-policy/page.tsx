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
          <p>Last updated December 23, 2026</p>
      </header>
      <div className="prose">
        <p>
          This policy covers the mobile app <strong>LearnAI: AI Course for Work</strong> (“LearnAI”, “the app”) on
          iPhone, iPad and Android, made by Aryan Gupta (“I”, “me”). The short version: there are no accounts, no ads
          and no ad tracking. Your name, answers and progress are saved on your phone. RevenueCat handles purchases.
          Version 2.1.1 and later counts which features get used, without your name or what you write, and you can turn
          that off. Section 3a says what each version does.
        </p>

        <div>
          <h2>1. What stays on your device</h2>
          <p>What you enter or earn in the app is saved on your device, not on a server of mine:</p>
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

        <div id="counts">
          <h2>3a. Usage counts</h2>
          <p>
            Counting shows me which parts of the app people use, what works and what breaks. What happens depends on
            your version, shown at the bottom of Profile:
          </p>
          <ul>
            <li>
              <strong>2.1.1 and later:</strong> counts go to{" "}
              <a href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer">
                PostHog
              </a>
              , a counting service that stores them for me in the United States. Counting is on unless you turn it
              off, and it starts only after the app has shown you a sentence about it with a switch beside it. In the
              EU and EEA, the UK, Switzerland, Canada, Brazil, South Korea, Turkey, China, Vietnam, Indonesia and South
              Africa the app asks you first, and nothing is counted unless you choose Allow or turn on Share usage counts
              in Profile yourself. To know which applies, the app looks at your phone’s region setting and time zone, not
              your location.
            </li>
            <li>
              <strong>2.1.0:</strong> counting is off unless you turned on Share usage counts. If you did, the app
              sends the name of the action and “iOS” or “Android” to a counter I run on Cloudflare, which keeps only
              daily totals. On iPhone and iPad it sends them only from copies installed from the App Store.
            </li>
            <li>
              <strong>2.0.0 and earlier:</strong> nothing is counted.
            </li>
          </ul>
          <p>What 2.1.1 and later count:</p>
          <ul>
            <li>
              screens opened, setup steps reached, features seen and used, lessons started, left and finished, whether
              a quick-check answer was right, streak length, and whether Discover loaded;
            </li>
            <li>
              which offer and plan were shown, whether a purchase or restore worked (and whether it began a free trial),
              and the reason if it didn’t, but never the price, your receipt or your payment details;
            </li>
            <li>errors: the type of error and where in the app’s code it happened, not its message;</li>
            <li>
              with each of these: the time, app version, system version, phone or tablet, language, the country in your
              phone’s region setting, whether you have Pro, and a random ID made on your phone for counting only.
            </li>
          </ul>
          <p>
            Never counted: your name, your job, the tasks and goals you picked in setup, anything you type, your
            prompts, your email address, your location or an advertising ID. The random ID ties one phone’s counts
            together, including that a purchase was made. It isn’t connected to your name, to other apps, or to the ID,
            receipts and payments that RevenueCat, Apple or Google hold for that purchase. Your IP address is used to
            deliver the counts and is not stored with them. I don’t sell counts, use them for ads, or let anyone else use
            them for their own purposes.
          </p>
          <p>
            To turn counting off, open Profile and switch off Share usage counts. The app stops at once and deletes the
            random ID and any counts still waiting on your phone. Your choice stays after updates, and the app works the
            same either way. PostHog keeps counts it has already received for up to 7 years.
          </p>
          <p>
            <strong>The LearnAI website</strong> (learnai-app-621.netlify.app) counts visits and store-button clicks
            by broad source, also with PostHog. It uses no cookies. PostHog turns your IP address, browser type and the
            site’s name into a code that changes every day, and doesn’t keep the address itself. It respects Do Not
            Track and Global Privacy Control, and you can{" "}
            <a href="https://learnai-app-621.netlify.app/#counts">turn it off on that site</a>. While
            counting is on, store links carry a campaign label, so Apple and Google can report totals.
          </p>
        </div>

        <div>
          <h2>4. What LearnAI does not do</h2>
          <ul>
            <li>No sign-up or account.</li>
            <li>No advertising and no ad tracking.</li>
            <li>No selling or sharing of personal data.</li>
            <li>No access to your contacts, photos, camera, microphone or location.</li>
          </ul>
          <p>
            If any of this changes, this page will be updated before the app update ships.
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
            LearnAI is for people aged 13 and over who want to use AI at work. It is not for children under 13, and I
            do not knowingly collect personal data from them. The app doesn’t ask your age, so usage counts can include
            people aged 13 to 17. Where the app asks before counting, it asks anyone under 18 to choose No thanks. If
            you think a child under 13 has used the app or sent me personal data, email me and I will delete what I can
            find.
          </p>
        </div>

        <div>
          <h2>7. Your choices and rights</h2>
          <p>
            You can delete your progress at any time by deleting the app. You can cancel a subscription in your Apple
            ID or Google Play settings. Depending on where you live (for example under India’s DPDP Act, the GDPR, or
            US state laws), you may have rights to access or delete data held about you, to object to its use, or to
            withdraw a yes you gave. For the purchase data held by RevenueCat, email me and I will arrange its deletion.
            Usage counts carry only a random ID that I can’t match to you, so the way to stop them is the switch in
            Profile.
          </p>
        </div>

        <div>
          <h2>8. Changes</h2>
          <p>
            If this policy changes, the new version will be posted on this page with a new date. This version is
            effective from December 23, 2026.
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
