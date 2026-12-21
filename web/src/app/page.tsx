import { Layout, EssayList } from "@/components";

export const dynamic = "force-static";

export default async function Home() {
  return (
    <Layout page="home">
      <div className="prose-custom">
        <h1>
          <em>Peace be upon you, fellow digital traveler.</em>
        </h1>

        <p>
          I am <strong>J. Shamsul</strong>, a Malaysian-born,
          <br />
          Singapore-based <strong>Staff Software Engineer</strong>.
        </p>

        <p>
          Currently working in the{" "}
          <a href="https://www.streem.com.au" target="_blank">
            real-time media intelligence
          </a>{" "}
          space, providing{" "}
          <em>
            <a href="https://www.cision.com/cisionone/" target="_blank">
              AI-powered Insights with Human-driven Impact
            </a>
          </em>
          . Previously, I spent nearly a decade with a{" "}
          <a href="https://www.grab.com/" target="_blank">
            ride-hailing start-up
          </a>{" "}
          from the Valley (Klang Valley, not Silicon), from its humble
          beginnings, through its journey across the causeway, and eventually on
          to the public markets, while{" "}
          <em>
            <a href="https://www.grab.com/sg/about/mission/" target="_blank">
              Driving Southeast Asia Forward
            </a>
          </em>
          .
        </p>

        <p>
          I am a husband, a father, and a son. A software builder by trade, a
          writer by inclination, and a seeker of beneficial knowledge.
        </p>

        <p>
          Here, you’ll find my writings: essays, field notes, and occasional
          ramblings, collected and archived for longevity.
        </p>
      </div>

      <div className="pt-8 prose-custom">
        <h2 className="font-medium">
          Essays from Code &amp; Codex newsletters:
        </h2>
        <EssayList filter="codex" limit={10} />

        <p className="pt-4">
          <a href="/code-and-codex">Read more essays →</a>
        </p>
      </div>

      <div className="pt-8 prose-custom">
        <h2 className="font-medium">Short notes and reflections.:</h2>
        <EssayList filter="others" />
      </div>

      {/* commenting this out first
      <div className="pt-12 prose-custom">
        <h2 className="font-medium">Newsletters</h2>
        <LinkBox
          url="https://codeandcodex.substack.com"
          label="Code & Codex"
          text="Essays on code, meaning, and modern myth."
        />
      </div>

      <div className="pt-1 prose-custom">
        <h2 className="font-medium">Experimenting</h2>
        <LinkBox
          url="https://ai.jshamsul.com"
          label="ai.jshamsul.com"
          text="Experimental AI-based tooling, just for fun."
        />
      </div>
      */}
    </Layout>
  );
}
