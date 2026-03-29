import { getHomeContent } from "@/features/settings/service";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HomeHeroForm }        from "@/features/settings/components/home-hero-form";
import { HomeMarqueeForm }     from "@/features/settings/components/home-marquee-form";
import { HomeFeaturedForm }    from "@/features/settings/components/home-featured-form";
import { HomeCollectionsForm } from "@/features/settings/components/home-collections-form";
import { HomeBrandsForm }      from "@/features/settings/components/home-brands-form";
import { HomeCtaForm }         from "@/features/settings/components/home-cta-form";
import { HomeAboutForm }       from "@/features/settings/components/home-about-form";

export default async function HomepageSettingsPage() {
  const content = await getHomeContent();

  const sections = [
    { id: "hero",        label: "Hero Banner",        description: "Full-height hero section at the top of the page.",   form: <HomeHeroForm        content={content.hero}        /> },
    { id: "marquee",     label: "Marquee Strip",      description: "Scrolling brand name ticker below the hero.",        form: <HomeMarqueeForm     content={content.marquee}     /> },
    { id: "featured",    label: "Featured Products",  description: "Latest product grid (New Arrivals section).",        form: <HomeFeaturedForm    content={content.featured}    /> },
    { id: "collections", label: "Collections Grid",   description: "Grid of active collections.",                        form: <HomeCollectionsForm content={content.collections} /> },
    { id: "brands",      label: "Brands Grid",        description: "Partner/brand names displayed in a grid.",           form: <HomeBrandsForm      content={content.brands}      /> },
    { id: "cta",         label: "Newsletter CTA",     description: "Email sign-up / next drop announcement section.",    form: <HomeCtaForm         content={content.cta}         /> },
    { id: "about",       label: "About Section",      description: "Brand story section with image and copy.",           form: <HomeAboutForm       content={content.about}       /> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold">Homepage</h2>
        <p className="text-muted-foreground text-sm">Edit the content of each section on the store homepage.</p>
      </div>

      <Accordion type="single" collapsible className="flex flex-col gap-2">
        {sections.map(({ id, label, description, form }) => (
          <AccordionItem key={id} value={id} className="rounded-lg border px-4">
            <AccordionTrigger className="py-4 hover:no-underline">
              <div className="flex flex-col items-start text-left">
                <span className="text-sm font-medium">{label}</span>
                <span className="text-xs text-muted-foreground font-normal">{description}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-6 pt-2">
              {form}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
