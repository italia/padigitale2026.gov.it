"use client";

import type {
  AccordionsFilterRecord,
  AllDatisQuery,
  AllNewsQuery,
  AllPagesQuery,
  AllResourcesQuery,
  AllSupportosQuery,
  BannerRecord,
  BloccoGraficoRecord,
  CardsGridAnnouncementRecord,
  CardsGridAttachmentRecord,
  CardsGridGenericRecord,
  CardsGridGuidelineRecord,
  CardsGridImagesFragmentFragment,
  CardsGridNewsRecord,
  CardsGridResourceRecord,
  CardsGridServiceRecord,
  CardsListFilterRecord,
  FaqQuery,
  FormAssistanceRecord,
  FormNewsletterRecord,
  FormToRecord,
  HeroRecord,
  HeroSearchRecord,
  ImageTextColumnRecord,
  ImmagineRecord,
  InstantSearchFaqRecord,
  LayoutSidebarFilterFragmentFragment,
  LayoutSidebarFragmentFragment,
  PageQuery,
  RichTextSectionFragmentFragment,
  SelectGraficoRecord,
  SplitBannerRecord,
  TableListFaqRecord,
  TableListRecord,
  TableListUpdateRecord,
  TabsWrapRecord,
  TextBicolumnRecord,
  TextColumnRecord,
  TimelineRecord,
  VideoPlayerRecord,
} from "@/graphql/generated";
import { AccordionsFilter } from "@/src/components/AccordionsFilter";
import { Banner } from "@/src/components/Banner";
import { BloccoGrafico } from "@/src/components/BloccoGrafico";
import { CardsGrid } from "@/src/components/CardsGrid";
import { CardsGridImages } from "@/src/components/CardsGridImages";
import { CardsListFilter } from "@/src/components/CardsListFilter";
import { FormNewsletter } from "@/src/components/FormNewsletter";
import { FormTo } from "@/src/components/FormTo";
import { Hero } from "@/src/components/Hero";
import { HeroSearch } from "@/src/components/HeroSearch";
import { HeroWithData } from "@/src/components/HeroWithData";
import { ImageTextColumn } from "@/src/components/ImageTextColumn";
import { Immagine } from "@/src/components/Immagine";
import { InstantSearchFaq } from "@/src/components/InstantSearchFaq";
import { LayoutSidebar } from "@/src/components/LayoutSidebar";
import { LayoutSidebarFilter } from "@/src/components/LayoutSidebarFilter";
import { RichTextSection } from "@/src/components/RichTextSection";
import { SelectGrafico } from "@/src/components/SelectGrafico";
import { SplitBanner } from "@/src/components/SplitBanner";
import { TableList } from "@/src/components/TableList";
import { TableListFaq } from "@/src/components/TableListFaq";
import { TableListUpdates } from "@/src/components/TableListUpdates";
import { TabsWrap } from "@/src/components/TabsWrap";
import { TextBicolumn } from "@/src/components/TextBicolumn";
import { TextColumn } from "@/src/components/TextColumn";
import { Timeline } from "@/src/components/Timeline";
import { UpdateDate } from "@/src/components/UpdateDate";
import { VideoPlayer } from "@/src/components/VideoPlayer";
import { PageContentTypeProvider } from "@/src/contexts/PageContentTypeContext";
import { FormAssistenza } from "./FormAssistenza";
import { FormValutazione } from "./FormValutazione";
import FragmentRedirect from "./FragmentRedirect";

type ModularContentProps =
  | {
      content: PageQuery | { page: AllPagesQuery["allPages"][number] };
      pageContentType: "page";
    }
  | { content: { page: NonNullable<FaqQuery["faq"]> }; pageContentType: "faq" }
  | {
      content: { page: AllNewsQuery["allNews"][number] };
      pageContentType: "news";
    }
  | {
      content: { page: AllResourcesQuery["allResources"][number] };
      pageContentType: "resource";
    }
  | {
      content: {
        page:
          | AllSupportosQuery["allSupportos"][number]
          | AllPagesQuery["allPages"][number];
      };
      pageContentType: "supporto";
    }
  | {
      content: { page: AllDatisQuery["allDatis"][number] };
      pageContentType: "dati";
    };

export function ModularContent({
  content,
  pageContentType,
}: ModularContentProps) {
  const { page } = content;
  const faq = pageContentType === "faq" ? content.page : null;
  const customUpdateDate =
    page && "customUpdateDate" in page ? page.customUpdateDate : null;

  return (
    <PageContentTypeProvider value={pageContentType}>
      <FragmentRedirect />
      {/* 
        FAQ pages ALWAYS have a HeroWithData as first element in the body 
        that is populated by the CMS page data automatically 
      */}
      {faq && (
        <HeroWithData
          props={{
            _createdAt: faq._createdAt,
            _updatedAt: faq._updatedAt,
            title: faq.title,
            updateDate: faq.customUpdateDate,
            argomento: faq.category,
            misura: faq.misura,
            beneficiari: faq.beneficiari,
          }}
        />
      )}
      {page?.body.map((el, idx) => {
        switch (el.__typename) {
          case "HeroRecord":
            return <Hero key={idx} props={el as HeroRecord} />;
          case "SplitBannerRecord":
            return <SplitBanner key={idx} props={el as SplitBannerRecord} />;
          case "BannerRecord":
            return <Banner key={idx} props={el as BannerRecord} />;
          case "RichTextSectionRecord":
            return (
              <RichTextSection
                key={idx}
                props={el as RichTextSectionFragmentFragment}
              />
            );
          case "VideoPlayerRecord":
            return <VideoPlayer key={idx} props={el as VideoPlayerRecord} />;
          case "CardsGridGenericRecord":
            return <CardsGrid key={idx} props={el as CardsGridGenericRecord} />;
          case "CardsGridAttachmentRecord":
            return (
              <CardsGrid key={idx} props={el as CardsGridAttachmentRecord} />
            );
          case "CardsGridServiceRecord":
            return <CardsGrid key={idx} props={el as CardsGridServiceRecord} />;
          case "CardsGridResourceRecord":
            return (
              <CardsGrid key={idx} props={el as CardsGridResourceRecord} />
            );
          case "CardsGridAnnouncementRecord":
            return (
              <CardsGrid key={idx} props={el as CardsGridAnnouncementRecord} />
            );
          case "CardsGridNewsRecord":
            return <CardsGrid key={idx} props={el as CardsGridNewsRecord} />;
          case "CardsGridGuidelineRecord":
            return (
              <CardsGrid key={idx} props={el as CardsGridGuidelineRecord} />
            );
          case "CardsGridImageRecord":
            return (
              <CardsGridImages
                key={idx}
                props={el as CardsGridImagesFragmentFragment}
              />
            );
          case "LayoutSidebarRecord":
            return (
              <LayoutSidebar
                key={idx}
                props={el as LayoutSidebarFragmentFragment}
              />
            );
          case "LayoutSidebarFilterRecord":
            return (
              <LayoutSidebarFilter
                key={idx}
                props={el as LayoutSidebarFilterFragmentFragment}
              />
            );
          case "TableListRecord":
            return <TableList key={idx} props={el as TableListRecord} />;
          case "TableListFaqRecord":
            return <TableListFaq key={idx} props={el as TableListFaqRecord} />;
          case "AccordionsFilterRecord":
            return (
              <AccordionsFilter
                key={idx}
                props={el as AccordionsFilterRecord}
              />
            );
          case "TableListUpdateRecord":
            return (
              <TableListUpdates key={idx} props={el as TableListUpdateRecord} />
            );
          case "CardsListFilterRecord":
            return (
              <CardsListFilter key={idx} props={el as CardsListFilterRecord} />
            );
          case "HeroSearchRecord":
            return <HeroSearch key={idx} props={el as HeroSearchRecord} />;
          case "InstantSearchFaqRecord":
            return (
              <InstantSearchFaq
                key={idx}
                props={el as InstantSearchFaqRecord}
              />
            );
          case "BloccoGraficoRecord":
            return (
              <BloccoGrafico key={idx} props={el as BloccoGraficoRecord} />
            );
          case "SelectGraficoRecord":
            return (
              <SelectGrafico key={idx} props={el as SelectGraficoRecord} />
            );
          case "TabsWrapRecord":
            return <TabsWrap key={idx} props={el as TabsWrapRecord} />;
          case "FormNewsletterRecord":
            return (
              <FormNewsletter key={idx} props={el as FormNewsletterRecord} />
            );
          case "FormToRecord":
            return <FormTo key={idx} props={el as FormToRecord} />;
          case "FormAssistanceRecord":
            return (
              <FormAssistenza key={idx} props={el as FormAssistanceRecord} />
            );
          case "ImageTextColumnRecord":
            return (
              <ImageTextColumn key={idx} props={el as ImageTextColumnRecord} />
            );
          case "TextColumnRecord":
            return <TextColumn key={idx} props={el as TextColumnRecord} />;
          case "TextBicolumnRecord":
            return <TextBicolumn key={idx} props={el as TextBicolumnRecord} />;
          case "TimelineRecord":
            return <Timeline key={idx} props={el as TimelineRecord} />;
          case "ImmagineRecord":
            return <Immagine key={idx} props={el as ImmagineRecord} />;
          default:
            return null;
        }
      })}
      {customUpdateDate && <UpdateDate date={customUpdateDate} />}
      {page?.nascondiValutazione === false && page.id && (
        <FormValutazione id={page.id} />
      )}
    </PageContentTypeProvider>
  );
}
