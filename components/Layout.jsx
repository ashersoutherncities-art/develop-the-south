import Navbar from './Navbar'
import Footer from './Footer'
import Head from 'next/head'

export default function Layout({ children, title, description }) {
  const metaTitle = title ? `${title} | Develop The South` : 'Develop The South — Modern Real Estate Initiative'
  const metaDesc = description || 'Develop The South is a premium real estate investment and development initiative building wealth and opportunity across South Carolina and the South.'

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
