import About from '../components/About/About';
import BtnBack from '@/components/BtnBack/BtnBack';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';
import Navbar from '@/components/Navbar/Navbar';
import Project from '@/components/Project/Project';
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>CS Tech</title>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel="icon" type="image/png" sizes="16x16"  href="cs-favicon.ico" />
      </Head>
      <Navbar />
      <BtnBack />
      <main>
        <About />
        <Project />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
