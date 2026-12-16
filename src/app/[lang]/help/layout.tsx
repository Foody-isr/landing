import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import SupportAssistant from '@/components/help/SupportAssistant';
import './support.css';

/** Shared public support shell and one assistant conversation across help routes. */
export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return <><Navbar /><SupportAssistant>{children}</SupportAssistant><Footer /></>;
}
