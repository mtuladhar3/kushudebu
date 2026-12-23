import Image from "next/image";
import Link from "next/link";
import RisingText from "@/components/home-1/RisingText";
import Contours from "@/components/ui/Contours";
import Parallax from "@/components/ui/Parallax";
import SubNav from "./SubNav";

// Photo banner for the inner pages, followed by links to the other About pages.
export default function PageTitle({ title, text, menu = "About Us", image = "/images/dummy/hero/village.jpg", counts }) {
  return (
    <section className="px-4 pb-4 pt-4 sm:px-8">
      <div className="relative mx-auto flex min-h-[30rem] max-w-[1776px] flex-col justify-end overflow-hidden rounded-3xl bg-brand text-white">
        <Parallax>
          <Image src={image} alt="" fill sizes="100vw" preload className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-tr from-brand via-brand/70 to-brand/10" />
        <Contours className="-right-40 -top-40 size-[44rem] text-white/20" />

        <div className="relative p-6 pt-24 sm:p-12 sm:pt-28">
          <p className="flex items-center gap-2 text-xs font-medium text-white/80">
            <Link href="/" className="hover:underline">Home</Link>
            {menu && (
              <>
                <span aria-hidden="true">/</span>
                <span>{menu}</span>
              </>
            )}
          </p>
          <RisingText as="h1" className="mt-5 max-w-3xl text-[2.5rem] sm:text-6xl lg:text-7xl">
            {title}
          </RisingText>
          <div className="mt-6 flex items-center gap-4">
            <span aria-hidden="true" className="h-1 w-14 shrink-0 rounded-full bg-brand-red" />
            <p className="max-w-lg leading-7 text-white/90">{text}</p>
          </div>
        </div>
      </div>
      {menu && <SubNav menu={menu} counts={counts} />}
    </section>
  );
}
