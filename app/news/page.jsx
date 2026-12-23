import PageTitle from "@/components/about/PageTitle";
import NewsList from "@/components/news/NewsList";
import Container from "@/components/ui/Container";
import { posts } from "@/data/newsData";

export const metadata = {
  title: "News and Events | Kushudebu Public Health Mission Nepal",
  description: "Camps, meetings and stories from Junbesi.",
};

export default function NewsPage() {
  return (
    <>
      <PageTitle menu={null} image="/images/dummy/hero/team.jpg" title="News and Events" text="Camps, meetings and stories from Junbesi." />
      <section className="bg-white pb-28 pt-16 sm:pt-24">
        <Container>
          {/* The list only needs the summaries, not the article bodies */}
          <NewsList posts={posts.map(({ body, ...summary }) => summary)} />
        </Container>
      </section>
    </>
  );
}
