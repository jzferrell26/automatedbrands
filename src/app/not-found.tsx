import Link from "next/link";
import { Arrow } from "@/components/brand";
import { notFound } from "@/content/site";

export default function NotFound() {
  return (
    <section className="not-found container">
      <h1>{notFound.title}</h1>
      <p>{notFound.body}</p>
      <div className="hero-actions">
        <Link href={notFound.hostsHref} className="button button-silver">{notFound.hosts} <Arrow /></Link>
        <Link href={notFound.homeHref} className="text-link">{notFound.home} <Arrow diagonal /></Link>
      </div>
    </section>
  );
}
