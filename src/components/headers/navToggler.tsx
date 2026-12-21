"use client";
import { Header, HeaderToggler, Icon } from "design-react-kit";

// The mobile and tablet menu button. Below the lg breakpoint it sits left of
// the logos, so it is rendered before the center header to come first in the
// focus order too (WCAG 2.4.3). The menu itself stays in NavHeader, after the
// center header, so that on desktop its links follow the logos and the search.
//
// The wrappers mirror NavHeader's, which bootstrap-italia positions over the
// center header below lg. Two of its rules only match the toggler inside
// NavHeader and are reproduced here: the primary icon color (it requires the
// navbar right after the center header), and the transparent background and
// -2px shift (they require a <nav>, and this button must stay outside the
// navigation landmark).
export default function NavToggler({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <Header theme="light" type="navbar" className="px-0 d-lg-none">
      <div className="it-header-navbar-wrapper theme-light-desk">
        <div className="container-xxl px-md-4">
          <div className="row">
            <div className="col-12 px-0">
              <div className="navbar navbar-expand-lg px-0 bg-transparent">
                <HeaderToggler
                  aria-controls="nav1"
                  aria-label={
                    isOpen
                      ? "Chiudi il menu di navigazione"
                      : "Apri il menu di navigazione"
                  }
                  isOpen={isOpen}
                  onClick={onToggle}
                  className="p-4"
                  style={{ transform: "translateX(-2px)" }}
                >
                  <Icon icon="it-burger" color="primary" />
                </HeaderToggler>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Header>
  );
}
