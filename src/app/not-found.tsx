import Link from "next/link";
import { Arrow } from "@/components/brand";
import { notFound } from "@/content/site";

export default function NotFound() {
  return (
    <section className="not-found container">
      <h1>{notFound.title}</h1>
      <p>{notFound.body}</p>
      <div className="hero-actions">
        <Link href={notFound.homeHref} className="button">{notFound.home} <Arrow /></Link>
        <Link href={notFound.projectHref} className="text-link">{notFound.project} <Arrow diagonal /></Link>
      </div>
    </section>
  );
}
