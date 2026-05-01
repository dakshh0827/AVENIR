import Link from "next/link"

const productLinks = ["The Vault", "Page Transition Course", "Icon Library", "Community", "Easings"]
const communityLinks = ["Showcase", "About Osmo", "Updates"]
const membershipLinks = ["Collection", "Pricing", "FAQs", "Support"]

export function Footer() {
  return (
    <footer className="bg-black pb-10 pt-20 text-white">
      <div className="mx-auto max-w-[1280px] px-[5vw]">
        <div className="flex items-start justify-between">
          <Link href="/" className="font-display text-3xl font-bold">
            osmo
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-n-400">
              Login
            </Link>
            <Link
              href="/plans"
              className="rounded-pill border border-white/20 px-5 py-2 transition hover:bg-white hover:text-black"
            >
              Join Osmo
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          <FooterCol title="Product" links={productLinks} />
          <FooterCol title="Community" links={communityLinks} />
          <FooterCol title="Membership" links={membershipLinks} />
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-n-400 md:flex-row md:items-center md:justify-between">
          <span>© 2025 osmo supply b.v.</span>
          <div className="flex gap-4">
            {[
              "Licensing",
              "T&CS",
              "Privacy",
              "Cookies",
            ].map((item) => (
              <Link key={item} href="/" className="hover:text-white">
                {item}
              </Link>
            ))}
          </div>
          <span>
            created by <Link href="/" className="hover:text-white">dennis</Link> <Link href="/" className="hover:text-white">ilja</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h5 className="mb-4 font-display text-sm font-semibold text-white">{title}</h5>
      <ul className="space-y-2">
        {links.map((item) => (
          <li key={item}>
            <Link href="/" className="text-sm text-n-400 transition hover:text-green">
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
