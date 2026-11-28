import type { AlertFragmentFragment } from "@/graphql/generated";
import { Alert as AlertComponent } from "design-react-kit";
import { StructuredText } from "react-datocms";

export function Alert({ props }: { props: AlertFragmentFragment }) {
  const { title, colore, testo } = props;
  return (
    <AlertComponent color={colore?.colore || "success"}>
      {title && <h4 className="alert-heading">{title}</h4>}
      {testo && <StructuredText key={JSON.stringify(testo)} data={testo} />}
    </AlertComponent>
  );
}
