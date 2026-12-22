
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

export default function Hello() {
  return (
    <div>
      <Head>
        <title>Hello World Page Title</title>
        <meta property="og:title" content="Hello World" key="title" />
      </Head>

      <div>Hello World!</div>

      <div>
        Use the HTML anchor for an{" "}
        <a href="https://nostarch.com">external link</a>
        {" "}and the Link component for an{" "}
        <Link href="/about">internal page</Link>.
      </div>

      <Image
        src="/vercel.svg"
        alt="Vercel Logo"
        width={72}
        height={16}
      />
    </div>
  );
}