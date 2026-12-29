import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "text" | "icon";

type Common = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = Common &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    download?: boolean;
  };

function classes(variant: Variant, className?: string) {
  return ["btn", `btn-${variant}`, className].filter(Boolean).join(" ");
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", className, children, ...rest } = props;
  const cls = classes(variant, className);

  if ("href" in rest && rest.href) {
    const { href, download, ...anchorRest } = rest;
    const isAppRoute =
      (href.startsWith("/") || href.startsWith("#")) &&
      !href.startsWith("//") &&
      !download;

    if (isAppRoute) {
      return (
        <Link className={cls} href={href} {...anchorRest}>
          {children}
        </Link>
      );
    }

    return (
      <a className={cls} href={href} download={download} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={cls} type={buttonRest.type ?? "button"} {...buttonRest}>
      {children}
    </button>
  );
}
