import { AppProps } from 'next/app';
import Head from 'next/head';
import { useEffect } from 'react';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    const removeFouc = () => {
      document.documentElement.classList.remove('fouc');
    };
    removeFouc();
  }, []);

  return (
    <>
      <Head>
        <title>Enterprise CRM Application</title>
        <meta name="description" content="An enterprise-grade CRM application with extensive features." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
