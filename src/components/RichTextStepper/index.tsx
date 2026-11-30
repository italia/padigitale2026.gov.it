"use client";

import Link from "next/link";
import {
  type RenderBlockContext,
  StructuredText,
  renderNodeRule,
} from "react-datocms";
import type {
  AlertFragmentFragment,
  StepperFragmentFragment,
  CardAttachmentRecord,
  ImagesGridRecord,
  ImmagineRecord,
  VideoPlayerRecord,
} from "@/graphql/generated";
import { Col, Container, Icon, Row, Section } from "design-react-kit";
import { ImagesGrid } from "@/src/components/ImagesGrid";
import { Alert } from "@/src/components/Alert";
import { VideoPlayer } from "@/src/components/VideoPlayer";

import styles from "./index.module.scss";
import classNames from "classnames/bind";
import { CardAttachment } from "@/src/components/CardAttachment";
import { Immagine } from "../Immagine";

const cn = classNames.bind(styles);

type RichTextStepperProps = NonNullable<
  StepperFragmentFragment["steps"][number]["stepBody"]
>;
type StepperContent = NonNullable<RichTextStepperProps["content"]>;
type StepperBlockWithId = Extract<
  StepperContent["blocks"][number],
  { id: string }
>;
type RichTextBlock =
  | StepperBlockWithId
  | AlertFragmentFragment
  | (ImagesGridRecord & { __typename: "ImagesGridRecord" })
  | (ImmagineRecord & { __typename: "ImmagineRecord" })
  | (VideoPlayerRecord & { __typename: "VideoPlayerRecord" });

export function RichTextStepper({ props }: { props: RichTextStepperProps }) {
  const { content, alignment = "left" } = props;

  const customNodeRules = [
    renderNodeRule(
      (node) => node.type === "link",
      ({ node, children }) => {
        const isExternal =
          node.url.startsWith("http://") || node.url.startsWith("https://");
        return (
          <Link
            prefetch={false}
            key={JSON.stringify(node.url)}
            href={node.url}
            className={isExternal ? "external-link" : ""}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
            {children}
            {isExternal && (
              <Icon
                className="mt-0"
                color="primary"
                icon="it-external-link"
                size="sm"
                title="Link esterno"
                padding
              />
            )}
          </Link>
        );
      },
    ),
  ];

  const renderBlock = ({ record }: RenderBlockContext<RichTextBlock>) => {
    if (!record?.__typename) return null;

    switch (record.__typename) {
      case "AlertRecord":
        return <Alert key={record.id} props={record} />;
      case "ImmagineRecord":
        return <Immagine key={record.id} props={record as ImmagineRecord} />;
      case "ImagesGridRecord":
        return (
          <ImagesGrid key={record.id} props={record as ImagesGridRecord} />
        );
      case "LinkRecord":
        return (
          <Link
            prefetch={false}
            key={record.id}
            className="fw-bold"
            href={record.href || `/${record.cmsPage?.slug || ""}`}
            target={record.target || "_self"}
            rel={record.target === "_blank" ? "noopener noreferrer" : undefined}
          >
            {record.text}
            {record.icon && (
              <Icon
                className="my-0"
                color="primary"
                icon={record.icon}
                size="sm"
                title=""
                padding
              />
            )}
          </Link>
        );
      case "CardAttachmentRecord":
        return (
          <div key={record.id} className={"pt-5 d-block"}>
            <CardAttachment props={record as CardAttachmentRecord} />
          </div>
        );
      case "ButtonRecord":
        return (
          <Link
            prefetch={false}
            key={record.id}
            className="btn btn-sm btn-outline-primary btn-mini"
            href={record.href || `/${record.cmsPage?.slug || ""}`}
            target={record.target || "_self"}
            rel={record.target === "_blank" ? "noopener noreferrer" : undefined}
          >
            {record.text}
            {record.icon && (
              <Icon
                className="my-0"
                color="primary"
                icon={record.icon}
                size="sm"
                title=""
                padding
              />
            )}
          </Link>
        );
      case "VideoPlayerRecord":
        return (
          <VideoPlayer key={record.id} props={record as VideoPlayerRecord} />
        );
      default:
        return null;
    }
  };

  return (
    <Section wrapperClassName={cn("p-0")}>
      <Container
        className={cn("p-0", {
          "text-center": alignment === "center",
          "text-end": alignment === "right",
        })}
      >
        <Row>
          <Col>
            {content && (
              <StructuredText
                key={JSON.stringify(content)}
                data={{
                  ...content,
                  // La query può restituire blocchi senza ID, che il renderer non può associare al testo.
                  blocks: content.blocks?.filter(
                    (block): block is StepperBlockWithId =>
                      "id" in block && typeof block.id === "string",
                  ),
                }}
                renderBlock={renderBlock}
                customNodeRules={customNodeRules}
              />
            )}
          </Col>
        </Row>
      </Container>
    </Section>
  );
}
