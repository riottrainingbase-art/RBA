import "./china-theme.css";

/** Colour-only regional presentation. No registration or navigation logic. */
export default function ChinaLayout({children}:{children:React.ReactNode}){
  return <div className="rba-cn-theme">{children}</div>;
}
