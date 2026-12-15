import Link from "next/link";
export default function NotFound() {
  return (
    <section className="band-forge page-head">
      <div className="wrap">
        <p className="label accent">404</p>
        <h1 className="h1">That page isn't in the bin.</h1>
        <div className="btn-row"><Link href="/" className="btn btn-primary btn-lg">Back to home</Link></div>
      </div>
    </section>
  );
}
